import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { sendQueuedAuditReadyEmail } from '@/lib/email-report';

const BASE_URL = 'https://viewinstaanon.com';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

function isAuthorized(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const sent = Buffer.from(req.headers.get('authorization') ?? '');
  const expected = Buffer.from(`Bearer ${secret}`);
  return sent.length === expected.length && timingSafeEqual(sent, expected);
}

export async function GET(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { data: pendingRows, error: fetchError } = await supabaseAdmin
    .from('queued_audits')
    .select('id, email, username')
    .eq('status', 'pending')
    .order('created_at', { ascending: true })
    .limit(10);

  if (fetchError) {
    return NextResponse.json({ error: fetchError.message }, { status: 500 });
  }

  if (!pendingRows || pendingRows.length === 0) {
    return NextResponse.json({ processed: 0, message: 'No pending queued audits.' });
  }

  let processed = 0;

  for (const row of pendingRows) {
    const handle = String(row.username || '').replace(/^@/, '').toLowerCase();

    try {
      const auditRes = await fetch(`${BASE_URL}/api/audit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: handle }),
      });

      const auditPayload = await auditRes.json().catch(() => null);

      if (auditRes.ok && auditPayload?.audit) {
        const emailResult = await sendQueuedAuditReadyEmail({
          to: row.email,
          username: handle,
          followersCount: auditPayload.audit.followers_count,
          engagementRate: auditPayload.audit.engagement_rate,
          medianViews: auditPayload.audit.median_views_last_12,
          rateLow: auditPayload.audit.est_sponsor_rate_low,
          rateHigh: auditPayload.audit.est_sponsor_rate_high,
        });

        if (emailResult.ok) {
          await supabaseAdmin
            .from('queued_audits')
            .update({ status: 'completed' })
            .eq('id', row.id);
          processed += 1;
        } else {
          // Email failed (for example, DNS still propagating). Keep the
          // row for retry instead of marking it completed.
          await supabaseAdmin
            .from('queued_audits')
            .update({ status: 'retry_needed' })
            .eq('id', row.id);
        }
      } else {
        await supabaseAdmin
          .from('queued_audits')
          .update({ status: 'retry_needed' })
          .eq('id', row.id);
      }
    } catch {
      await supabaseAdmin
        .from('queued_audits')
        .update({ status: 'retry_needed' })
        .eq('id', row.id);
    }
  }

  return NextResponse.json({
    processed,
    attempted: pendingRows.length,
  });
}
