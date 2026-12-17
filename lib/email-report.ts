const RESEND_ENDPOINT = 'https://api.resend.com/emails';

export async function sendQueuedAuditReadyEmail(params: {
  to: string;
  username: string;
  followersCount?: number;
  engagementRate?: number;
  medianViews?: number;
  rateLow?: number;
  rateHigh?: number;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error('RESEND_API_KEY is not configured');
  }

  const handle = params.username.replace(/^@/, '').toLowerCase();
  const reportUrl = `https://viewinstaanon.com/audit/${encodeURIComponent(handle)}`;
  const compareUrl = 'https://viewinstaanon.com/compare';

  const hasMetrics = params.followersCount && params.followersCount > 0;
  const rateLine =
    params.rateLow && params.rateHigh
      ? `$${Number(params.rateLow).toLocaleString()}–$${Number(params.rateHigh).toLocaleString()}`
      : 'See report';

  const html = `
    <div style="font-family: Helvetica, Arial, sans-serif; background-color: #09090b; color: #fafafa; padding: 36px 28px; max-width: 580px; margin: 0 auto; border: 1px solid #27272a;">
      <p style="font-family: 'Courier New', monospace; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #71717a; border-bottom: 1px solid #27272a; padding-bottom: 12px; margin: 0 0 24px;">
        VIEWINSTAANON &nbsp;|&nbsp; PUBLIC RECORD REPORT
      </p>

      <h1 style="font-family: Helvetica, Arial, sans-serif; font-size: 22px; font-weight: 700; letter-spacing: -0.02em; line-height: 1.25; margin: 0 0 12px; color: #ffffff;">
        Your report for @${handle} is ready.
      </h1>

      <p style="font-family: Arial, Helvetica, sans-serif; font-size: 14px; line-height: 1.6; color: #a1a1aa; margin: 0 0 24px;">
        The queued lookup finished indexing. Below is the snapshot pulled from public profile records.
      </p>

      ${
        hasMetrics
          ? `
        <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse; border: 1px solid #27272a; margin-bottom: 24px;">
          <tr>
            <td style="padding: 12px 14px; border-right: 1px solid #27272a; border-bottom: 1px solid #27272a; font-family: 'Courier New', monospace; font-size: 10px; color: #71717a; text-transform: uppercase;">Followers</td>
            <td style="padding: 12px 14px; border-bottom: 1px solid #27272a; font-family: 'Courier New', monospace; font-size: 10px; color: #71717a; text-transform: uppercase;">Engagement Rate</td>
          </tr>
          <tr>
            <td style="padding: 12px 14px; border-right: 1px solid #27272a; border-bottom: 1px solid #27272a; font-family: 'Courier New', monospace; font-size: 16px; font-weight: 700; color: #fafafa;">${Number(params.followersCount).toLocaleString()}</td>
            <td style="padding: 12px 14px; border-bottom: 1px solid #27272a; font-family: 'Courier New', monospace; font-size: 16px; font-weight: 700; color: #10b981;">${params.engagementRate ?? 0}%</td>
          </tr>
          <tr>
            <td style="padding: 12px 14px; border-right: 1px solid #27272a; font-family: 'Courier New', monospace; font-size: 10px; color: #71717a; text-transform: uppercase;">Median Views (12)</td>
            <td style="padding: 12px 14px; font-family: 'Courier New', monospace; font-size: 10px; color: #71717a; text-transform: uppercase;">Est. Post Value</td>
          </tr>
          <tr>
            <td style="padding: 12px 14px; border-right: 1px solid #27272a; font-family: 'Courier New', monospace; font-size: 16px; font-weight: 700; color: #fafafa;">${Number(params.medianViews || 0).toLocaleString()}</td>
            <td style="padding: 12px 14px; font-family: 'Courier New', monospace; font-size: 16px; font-weight: 700; color: #fafafa;">${rateLine}</td>
          </tr>
        </table>`
          : ''
      }

      <div style="margin: 24px 0 28px;">
        <a href="${reportUrl}" style="display: inline-block; background-color: #e11d48; color: #ffffff; text-decoration: none; font-family: Helvetica, Arial, sans-serif; font-weight: 700; font-size: 13px; letter-spacing: 0.02em; padding: 12px 24px;">
          Open @${handle} Report
        </a>
      </div>

      <p style="font-family: Arial, Helvetica, sans-serif; font-size: 12px; line-height: 1.6; color: #71717a; border-top: 1px solid #27272a; padding-top: 16px; margin: 0;">
        Need a side-by-side comparison before signing? Run two accounts at
        <a href="${compareUrl}" style="color: #fafafa; text-decoration: underline;">viewinstaanon.com/compare</a>.
      </p>
    </div>
  `;

  const res = await fetch(RESEND_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'ViewInstaAnon <reports@viewinstaanon.com>',
      to: [params.to],
      subject: `Report ready: @${handle}`,
      html,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Resend failed (${res.status}): ${errText}`);
  }
}
