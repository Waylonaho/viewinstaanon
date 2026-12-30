import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_PATTERN = /^[a-z0-9._]{1,30}$/;
const ACTIVE_STATUSES = ['pending', 'processing', 'retry_needed'];

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body?.email || '').trim().toLowerCase();
    const username = String(body?.username || '').trim().replace(/^@/, '').toLowerCase();

    if (!EMAIL_PATTERN.test(email) || !USERNAME_PATTERN.test(username)) {
      return NextResponse.json(
        { error: 'Enter a valid email address and Instagram handle.' },
        { status: 400 }
      );
    }

    // Avoid duplicate active jobs (and duplicate emails) when a user retries
    // the form or a client repeats the request. A DB unique constraint is still
    // preferable for absolute race-proofing, but this keeps this route safe
    // with the existing schema and does not mutate existing rows.
    const { data: existing, error: lookupError } = await supabaseAdmin
      .from('queued_audits')
      .select('id, status')
      .eq('email', email)
      .eq('username', username)
      .in('status', ACTIVE_STATUSES)
      .limit(1)
      .maybeSingle();

    if (lookupError) {
      console.error('Could not check for an existing queued audit.', lookupError.message);
      return NextResponse.json(
        { error: 'Could not queue your report right now. Please try again shortly.' },
        { status: 500 }
      );
    }

    if (existing) {
      return NextResponse.json({
        ok: true,
        alreadyQueued: true,
        message: `@${username} is already queued for ${email}. We will send the report when it is ready.`,
      });
    }

    const { error } = await supabaseAdmin
      .from('queued_audits')
      .insert({ email, username, status: 'pending' });

    if (error) {
      console.error('Could not insert queued audit.', error.message);
      return NextResponse.json(
        { error: 'Could not queue your report right now. Please try again shortly.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: `Queued @${username}. We will send the completed report to ${email} as soon as indexing finishes.`,
    });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}
