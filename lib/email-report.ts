const RESEND_ENDPOINT = 'https://api.resend.com/emails';

export type SendQueuedAuditReadyEmailResult =
  | { ok: true }
  | { ok: false; error: string };

function escapeHtml(value: string): string {
  return value.replace(/[&<>'"]/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;',
    };
    return entities[character];
  });
}

export async function sendQueuedAuditReadyEmail(params: {
  to: string;
  username: string;
  followersCount?: number;
  engagementRate?: number;
  medianViews?: number;
  rateLow?: number;
  rateHigh?: number;
}): Promise<SendQueuedAuditReadyEmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn('Resend email skipped: RESEND_API_KEY is not configured.');
    return { ok: false, error: 'Email is not configured yet.' };
  }

  const recipient = params.to.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) {
    return { ok: false, error: 'The queued email address is invalid.' };
  }

  const handle = params.username.replace(/^@/, '').toLowerCase();
  const safeHandle = escapeHtml(handle);
  const reportUrl = `https://viewinstaanon.com/audit/${encodeURIComponent(handle)}`;
  const compareUrl = 'https://viewinstaanon.com/compare';
  const hasMetrics = Number.isFinite(params.followersCount) && (params.followersCount ?? 0) > 0;
  const rateLine =
    Number.isFinite(params.rateLow) && Number.isFinite(params.rateHigh)
      ? `$${Number(params.rateLow).toLocaleString()}–$${Number(params.rateHigh).toLocaleString()}`
      : 'See report';

  const html = `
    <div style="background-color: #09090b; padding: 32px 16px;">
      <div style="font-family: Helvetica, Arial, sans-serif; background-color: #0d0d10; color: #fafafa; padding: 28px; max-width: 580px; margin: 0 auto; border: 1px solid rgba(255,255,255,0.12); border-radius: 0px;">
        <p style="font-family: 'Courier New', monospace; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #71717a; border-bottom: 1px solid rgba(255,255,255,0.12); padding-bottom: 12px; margin: 0 0 24px;">VIEWINSTAANON &nbsp;|&nbsp; PUBLIC RECORD REPORT</p>
        <h1 style="font-family: Helvetica, Arial, sans-serif; font-size: 22px; font-weight: 700; letter-spacing: -0.02em; line-height: 1.25; margin: 0 0 12px; color: #ffffff;">Your report for @${safeHandle} is ready.</h1>
        <p style="font-family: Arial, Helvetica, sans-serif; font-size: 14px; line-height: 1.6; color: #a1a1aa; margin: 0 0 24px;">The queued lookup finished. Here is the snapshot from public profile records.</p>
        ${hasMetrics ? `<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse; border: 1px solid rgba(255,255,255,0.12); margin-bottom: 24px;"><tr><td style="padding: 12px 14px; border-right: 1px solid rgba(255,255,255,0.12); border-bottom: 1px solid rgba(255,255,255,0.12); font-family: 'Courier New', monospace; font-size: 10px; color: #71717a; text-transform: uppercase;">Followers</td><td style="padding: 12px 14px; border-bottom: 1px solid rgba(255,255,255,0.12); font-family: 'Courier New', monospace; font-size: 10px; color: #71717a; text-transform: uppercase;">Engagement Rate</td></tr><tr><td style="padding: 12px 14px; border-right: 1px solid rgba(255,255,255,0.12); border-bottom: 1px solid rgba(255,255,255,0.12); font-family: 'Courier New', monospace; font-size: 16px; font-weight: 700; color: #fafafa;">${Number(params.followersCount).toLocaleString()}</td><td style="padding: 12px 14px; border-bottom: 1px solid rgba(255,255,255,0.12); font-family: 'Courier New', monospace; font-size: 16px; font-weight: 700; color: #10b981;">${Number(params.engagementRate ?? 0)}%</td></tr><tr><td style="padding: 12px 14px; border-right: 1px solid rgba(255,255,255,0.12); font-family: 'Courier New', monospace; font-size: 10px; color: #71717a; text-transform: uppercase;">Median Views (12)</td><td style="padding: 12px 14px; font-family: 'Courier New', monospace; font-size: 10px; color: #71717a; text-transform: uppercase;">Est. Post Value</td></tr><tr><td style="padding: 12px 14px; border-right: 1px solid rgba(255,255,255,0.12); font-family: 'Courier New', monospace; font-size: 16px; font-weight: 700; color: #fafafa;">${Number(params.medianViews || 0).toLocaleString()}</td><td style="padding: 12px 14px; font-family: 'Courier New', monospace; font-size: 16px; font-weight: 700; color: #fafafa;">${rateLine}</td></tr></table>` : ''}
        <div style="margin: 24px 0 28px;"><a href="${reportUrl}" style="display: inline-block; background-color: #e11d48; color: #ffffff; text-decoration: none; font-family: Helvetica, Arial, sans-serif; font-weight: 700; font-size: 13px; padding: 12px 24px;">Open @${safeHandle} Report</a></div>
        <p style="font-family: Arial, Helvetica, sans-serif; font-size: 12px; line-height: 1.6; color: #71717a; border-top: 1px solid rgba(255,255,255,0.12); padding-top: 16px; margin: 0;">Need a side-by-side check? <a href="${compareUrl}" style="color: #fafafa; text-decoration: underline;">Compare two accounts</a>.</p>
      </div>
    </div>
  `;

  try {
    const res = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || 'ViewInstaAnon <noreply@viewinstaanon.com>',
        to: [recipient],
        subject: `Report ready: @${handle}`,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      console.warn(`Resend rejected queued-audit email (${res.status}).`);
      return { ok: false, error: 'Email could not be sent right now; it will be retried.' };
    }
  } catch (err) {
    console.warn('Resend request failed for queued-audit email.', err instanceof Error ? err.message : 'network error');
    return { ok: false, error: 'Email could not be sent right now; it will be retried.' };
  }

  return { ok: true };
}
