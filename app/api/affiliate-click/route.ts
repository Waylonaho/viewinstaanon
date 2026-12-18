import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const partner = String(body.partner || 'unknown').toLowerCase().slice(0, 64);
    const sourcePath = String(body.source_path || '/').slice(0, 255);
    const placement = String(body.placement || 'card').slice(0, 64);
    const username = body.username ? String(body.username).toLowerCase().slice(0, 64) : null;

    const { error } = await supabaseAdmin.from('affiliate_clicks').insert([
      {
        partner,
        source_path: sourcePath,
        placement,
        username,
      },
    ]);

    if (error) {
      return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
