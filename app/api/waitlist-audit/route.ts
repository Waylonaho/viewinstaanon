import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email || '').trim().toLowerCase();
    const username = String(body.username || '')
      .trim()
      .replace(/^@/, '')
      .toLowerCase();

    if (!email || !email.includes('@') || !username) {
      return NextResponse.json(
        { error: 'Enter a valid email address and Instagram handle.' },
        { status: 400 }
      );
    }

    const { error } = await supabaseAdmin
      .from('queued_audits')
      .insert({ email, username, status: 'pending' });

    if (error) {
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
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
