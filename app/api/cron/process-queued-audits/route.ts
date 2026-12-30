import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { sendQueuedAuditReadyEmail } from '@/lib/email-report';

const BASE_URL = 'https://viewinstaanon.com';
const BATCH_SIZE = 10;
const RETRYABLE_STATUSES = ['pending', 'retry_needed'];

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

function isAuthorized(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const sent = Buffer.from(req.headers.get('authorization') ?? '');
  const expected = Buffer.from(`Bearer ${secret}`);
  return sent.length === expected.length && timingSafeEqual(sent, expected);
}

async function setStatus(id: string, status: 'completed' | 'retry_needed' | 'failed') {
  const { error } = await supabaseAdmin.from('queued_audits').update({ status }).eq('id', id);
  if (error) console.error(`Could not set queued audit ${id} to ${status}.`, error.message);
  return !error;
}

export async function GET(req: Request) {
  if (!isAuthorized(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { data: candidates, error: fetchError } = await supabaseAdmin
    .from('queued_audits')
    .select('id, email, username')
    .in('status', RETRYABLE_STATUSES)
    .order('created_at', { ascending: true })
    .limit(BATCH_SIZE);

  if (fetchError) {
    console.error('Could not load queued audits.', fetchError.message);
    return NextResponse.json({ error: 'Could not load queued audits.' }, { status: 500 });
  }

  let processed = 0;
  let attempted = 0;

  for (const candidate of candidates ?? []) {
    // The conditional update is the claim. A second cron invocation cannot
    // process this row while it is in processing state.
    const { data: row, error: claimError } = await supabaseAdmin
      .from('queued_audits')
      .update({ status: 'processing' })
      .eq('id', candidate.id)
      .in('status', RETRYABLE_STATUSES)
      .select('id, email, username')
      .maybeSingle();

    if (claimError) {
      console.error(`Could not claim queued audit ${candidate.id}.`, claimError.message);
      continue;
    }
    if (!row) continue;
    attempted += 1;

    const handle = String(row.username || '').replace(/^@/, '').toLowerCase();
    try {
      const auditRes = await fetch(`${BASE_URL}/api/audit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: handle }),
        signal: AbortSignal.timeout(45_000),
      });
      const auditPayload = await auditRes.json().catch(() => null);

      if (!auditRes.ok || !auditPayload?.audit) {
        // Invalid/private/nonexistent accounts are not made retryable forever;
        // provider outages and throttling are.
        await setStatus(row.id, auditRes.status === 429 || auditRes.status >= 500 ? 'retry_needed' : 'failed');
        continue;
      }
      if (auditPayload.ai_unavailable) {
        await setStatus(row.id, 'retry_needed');
        continue;
      }

      // /api/audit can return a payload even if its upsert failed. Only send
      // the ready email after the exact returned snapshot is present in DB.
      const { data: persisted, error: persistedError } = await supabaseAdmin
        .from('audits')
        .select('username, updated_at')
        .eq('username', handle)
        .eq('updated_at', auditPayload.audit.updated_at)
        .limit(1)
        .maybeSingle();
      if (persistedError || !persisted) {
        if (persistedError) console.error(`Could not verify audit ${handle}.`, persistedError.message);
        await setStatus(row.id, 'retry_needed');
        continue;
      }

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
        if (await setStatus(row.id, 'completed')) processed += 1;
      } else {
        await setStatus(row.id, 'retry_needed');
      }
    } catch (error) {
      console.error(`Queued audit ${row.id} failed transiently.`, error instanceof Error ? error.message : error);
      await setStatus(row.id, 'retry_needed');
    }
  }

  return NextResponse.json({ processed, attempted, considered: candidates?.length ?? 0 });
}
