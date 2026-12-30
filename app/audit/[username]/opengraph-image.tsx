import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'ViewInstaAnon Creator Diagnostic Report';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OgImage({
  params,
}: {
  params: { username: string };
}) {
  const handle = params.username.replace(/^@/, '').toLowerCase();

  let followers = 'Public Profile';
  let engagement = '—';
  let medianViews = '—';
  let niche = 'Instagram Analytics Report';

  try {
    // Keep this Edge-compatible: importing the server Supabase client can
    // make ImageResponse fail before it can emit any bytes.
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !serviceKey) throw new Error('Supabase is not configured');
    const response = await fetch(
      `${supabaseUrl}/rest/v1/audits?select=followers_count,engagement_rate,niche,raw_posts&username=eq.${encodeURIComponent(handle)}&limit=1`,
      {
        headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` },
        cache: 'no-store',
      },
    );
    if (!response.ok) throw new Error(`Audit lookup failed: ${response.status}`);
    const rows = (await response.json()) as Array<{
      followers_count?: number | null;
      engagement_rate?: number | null;
      niche?: string | null;
      raw_posts?: unknown;
    }>;
    const data = rows[0];

    if (data) {
      if (data.followers_count) {
        followers = Number(data.followers_count).toLocaleString();
      }
      if (data.engagement_rate !== null && data.engagement_rate !== undefined) {
        engagement = `${data.engagement_rate}%`;
      }
      const videoViews = (Array.isArray(data.raw_posts) ? data.raw_posts : [])
        .map((p: any) => Number(p?.views || 0))
        .filter((v: number) => v > 0)
        .sort((a: number, b: number) => a - b);
      if (videoViews.length > 0) {
        const mid = Math.floor(videoViews.length / 2);
        const median =
          videoViews.length % 2 !== 0
            ? videoViews[mid]
            : Math.round((videoViews[mid - 1] + videoViews[mid]) / 2);
        medianViews = median.toLocaleString();
      }
      if (data.niche) {
        niche = data.niche;
      }
    }
  } catch {
    // Fall back to default labels if edge fetch times out
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#09090b',
          color: '#fafafa',
          padding: '64px',
          fontFamily: 'sans-serif',
          border: '2px solid rgba(255,255,255,0.12)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 22, fontWeight: 700, color: '#fb7185', letterSpacing: '0.06em' }}>
            VIEWINSTAANON • PUBLIC MEDIA REPORT
          </span>
          <span style={{ fontSize: 20, color: '#a1a1aa' }}>{niche}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ fontSize: 68, fontWeight: 800, letterSpacing: '-0.03em' }}>
            {`@${handle}`}
          </div>
          <div style={{ fontSize: 26, color: '#a1a1aa' }}>
            Engagement Rate, Last-12 Median Views, Sponsorship Load and Funnel Stack
          </div>
        </div>

        <div style={{ display: 'flex', gap: '28px' }}>
          <div
            style={{
              flex: 1,
              backgroundColor: '#0d0d10',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '0px',
              padding: '24px 28px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span style={{ fontSize: 18, color: '#71717a' }}>AUDIENCE</span>
            <span style={{ fontSize: 40, fontWeight: 800, marginTop: '6px' }}>{followers}</span>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: '#0d0d10',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '0px',
              padding: '24px 28px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span style={{ fontSize: 18, color: '#71717a' }}>ENGAGEMENT RATE</span>
            <span style={{ fontSize: 40, fontWeight: 800, color: '#34d399', marginTop: '6px' }}>
              {engagement}
            </span>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: '#0d0d10',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '0px',
              padding: '24px 28px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span style={{ fontSize: 18, color: '#71717a' }}>MEDIAN VIEWS (12)</span>
            <span style={{ fontSize: 40, fontWeight: 800, color: '#38bdf8', marginTop: '6px' }}>
              {medianViews}
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
