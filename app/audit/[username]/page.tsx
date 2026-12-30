import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { supabaseAdmin } from '@/lib/supabase';
import DossierClient from '@/components/DossierClient';
import JsonLd from '@/components/JsonLd';
import { buildAuditProfileSchema } from '@/lib/schema';
import { hasUsableAiAnalysis } from '@/lib/audit-state';

type Props = {
  params: { username: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const clean = params.username.toLowerCase();
  const canonical = `https://viewinstaanon.com/audit/${clean}`;
  let audit: {
    username: string;
    display_name: string | null;
    niche: string | null;
    followers_count: number | null;
    engagement_rate: number | null;
    ad_saturation_pct: number | null;
  } | null = null;
  try {
    const { data, error } = await supabaseAdmin
      .from('audits')
      .select('username, display_name, niche, followers_count, engagement_rate, ad_saturation_pct')
      .eq('username', clean)
      .maybeSingle();
    if (error) throw error;
    audit = data;
  } catch (err) {
    console.error(`Audit metadata query failed for ${clean}:`, err);
  }

  if (!audit) {
    const title = `@${clean} Instagram Account Report`;
    const description = `Public Instagram account report for @${clean}.`;
    return {
      title,
      description,
      robots: { index: false, follow: true },
      alternates: { canonical },
      openGraph: { type: 'website', url: canonical, title, description, siteName: 'ViewInstaAnon' },
      twitter: { card: 'summary_large_image', title, description },
    };
  }

  const isEnriched = Number(audit.followers_count || 0) > 0;

  const erText = audit.engagement_rate !== null && audit.engagement_rate !== undefined ? `${audit.engagement_rate}% ER` : 'Engagement data';
  const adText = audit.ad_saturation_pct !== null && audit.ad_saturation_pct !== undefined ? `${audit.ad_saturation_pct}% ad saturation` : 'sponsored-post analysis';
  const title = `@${audit.username} Instagram Report: ${erText}, Sponsors & Reach`;
  const description = `Public Instagram account report for ${audit.display_name || `@${audit.username}`} (@${audit.username}). Review ${adText}, top-performing Reel hooks, and bio conversion links.`;
  return {
    title,
    description,
    robots: isEnriched ? { index: true, follow: true } : { index: false, follow: true },
    alternates: { canonical },
    openGraph: { type: 'website', url: canonical, title, description, siteName: 'ViewInstaAnon' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function AuditDossierPage({ params }: Props) {
  const clean = params.username.toLowerCase();

  let { data: audit } = await supabaseAdmin
    .from('audits')
    .select('*')
    .eq('username', clean)
    .single();

  if (!audit) {
    notFound();
  }

  // Retry seeded/core-only rows on a real page view. Core-only rows are not
  // cache-complete, so a later request can recover after Gemini capacity clears.
  if (!hasUsableAiAnalysis(audit)) {
    try {
      const baseUrl = process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : 'https://viewinstaanon.com';
      const res = await fetch(`${baseUrl}/api/audit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: clean, forceRefresh: true }),
        cache: 'no-store',
      });
      if (res.ok) {
        const refreshed = await res.json();
        if (refreshed.audit) audit = refreshed.audit;
      }
    } catch {
      // Fallback gracefully to stub if rate-limited
    }
  }

  const { data: related } = await supabaseAdmin
    .from('audits')
    .select('username, engagement_rate')
    .eq('niche', audit.niche)
    .neq('username', clean)
    .limit(6);

  return (
    <>
      <JsonLd data={buildAuditProfileSchema(audit)} />
      <DossierClient audit={audit} relatedAudits={related || []} />
    </>
  );
}
