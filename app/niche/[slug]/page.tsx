import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { supabaseAdmin } from '@/lib/supabase';
import { ArrowUpRight } from 'lucide-react';
import { getDynamicAffiliateRecommendation } from '@/lib/affiliates';
import JsonLd from '@/components/JsonLd';
import { buildNicheLeaderboardSchema } from '@/lib/schema';

const NICHE_MAP: Record<string, { title: string; dbName: string; summary: string }> = {
  'd2c-fitness-supplements': {
    title: 'D2C Fitness & Supplements',
    dbName: 'D2C Fitness & Supplements',
    summary: 'See typical engagement, supplement sponsor frequency, and top-performing training Reel hooks.',
  },
  'skincare-beauty-cosmetics': {
    title: 'Skincare, Beauty & Cosmetics',
    dbName: 'Skincare, Beauty & Cosmetics',
    summary: 'Check brand deals, affiliate storefronts, and tutorial hooks across dermatologists and founders.',
  },
  'b2b-saas-ai-tools': {
    title: 'B2B SaaS & AI Tools',
    dbName: 'B2B SaaS & AI Tools',
    summary: 'See how AI educators and software founders turn Reels into newsletter sign-ups and trials.',
  },
  'ecommerce-fashion-apparel': {
    title: 'Ecommerce Fashion & Apparel',
    dbName: 'Ecommerce Fashion & Apparel',
    summary: 'Compare regular engagement against paid promos across clothing labels and creators.',
  },
  'personal-finance-investing': {
    title: 'Personal Finance & Investing',
    dbName: 'Personal Finance & Investing',
    summary: 'Look at affiliate disclosures, course links, and the comment prompts finance accounts use to start DMs.',
  },
  'real-estate-architecture': {
    title: 'Real Estate & Architecture',
    dbName: 'Real Estate & Architecture',
    summary: 'Compare brokers, commercial investors, and design studios on engagement and lead links.',
  },
  'food-beverage-coffee-brands': {
    title: 'Food, Beverage & Coffee Brands',
    dbName: 'Food, Beverage & Coffee Brands',
    summary: 'Explore recipe hooks, cookbook launches, and brand partnerships in food and coffee.',
  },
  'pet-care-accessories': {
    title: 'Pet Care & Accessories',
    dbName: 'Pet Care & Accessories',
    summary: 'See pet stores, sponsor frequency, and engagement rates for top pet accounts.',
  },
  'digital-marketing-growth-agencies': {
    title: 'Digital Marketing & Growth Agencies',
    dbName: 'Digital Marketing & Growth Agencies',
    summary: 'See how agency founders and marketing tools use carousels and DM triggers to get leads.',
  },
  'productivity-creator-economy-educators': {
    title: 'Productivity & Creator Economy Educators',
    dbName: 'Productivity & Creator Economy Educators',
    summary: 'Check template sellers, cohort educators, and creator-economy accounts.',
  },
};

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const niche = NICHE_MAP[params.slug.toLowerCase()];
  if (!niche) return { title: 'Instagram Category Benchmarks' };

  const slug = params.slug.toLowerCase();
  const canonical = `https://viewinstaanon.com/niche/${slug}`;
  const title = `${niche.title} Instagram Benchmarks & Top Accounts (2026)`;
  return {
    title,
    description: niche.summary,
    alternates: { canonical },
    openGraph: { type: 'website', url: canonical, title, description: niche.summary, siteName: 'ViewInstaAnon' },
    twitter: { card: 'summary_large_image', title, description: niche.summary },
  };
}

export default async function NicheLeaderboardPage({ params }: Props) {
  const slug = params.slug.toLowerCase();
  const niche = NICHE_MAP[slug];
  if (!niche) notFound();

  let accounts: Array<{ username: string; display_name: string | null; followers_count: number | null; engagement_rate: number | null; ad_saturation_pct: number | null; funnel_stack: any }> | null = null;
  try {
    const { data, error } = await supabaseAdmin
      .from('audits')
      .select('username, display_name, followers_count, engagement_rate, ad_saturation_pct, funnel_stack')
      .eq('niche', niche.dbName)
      .order('followers_count', { ascending: false })
      .limit(60);
    if (error) throw error;
    accounts = data;
  } catch (err) {
    console.error(`Niche leaderboard query failed for ${slug}:`, err);
    accounts = null;
  }
  const list = accounts || [];
  const enriched = list.filter((a) => Number(a.followers_count || 0) > 0);
  const avgER =
    enriched.length > 0
      ? (enriched.reduce((sum, a) => sum + Number(a.engagement_rate || 0), 0) / enriched.length).toFixed(2)
      : null;
  const avgAdPct =
    enriched.length > 0
      ? Math.round(enriched.reduce((sum, a) => sum + Number(a.ad_saturation_pct || 0), 0) / enriched.length)
      : null;

  const nichePartner = getDynamicAffiliateRecommendation({
    niche: niche.dbName,
    engagement_rate: avgER === null ? undefined : Number(avgER),
    ad_saturation_pct: avgAdPct ?? undefined,
  });
  const nicheSchema = buildNicheLeaderboardSchema(slug, niche.title, enriched.map((account) => account.username));

  return (
    <>
    <JsonLd data={nicheSchema} />
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <nav className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-zinc-500 mb-6">
        <a href="/" className="hover:text-zinc-200 transition-colors">Home</a>
        <span>/</span>
        <a href="/niche" className="hover:text-zinc-200 transition-colors">Categories</a>
        <span>/</span>
        <span className="text-zinc-300">{niche.title}</span>
      </nav>

      <div className="max-w-3xl mb-10">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-rose-500 block mb-2">
          2026 Category Snapshot
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-zinc-50 mb-4 leading-[1.06]">
          {niche.title}
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
          {niche.summary}
        </p>
      </div>

      {/* Category Summary Cards */}
      {list.length > 0 && (
      <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-l border-white/[0.12] mb-10">
        <div className="p-5 bg-[#0d0d10] border-r border-b border-white/[0.12]">
          <span className="font-mono text-[10px] uppercase text-zinc-500 block">Accounts Checked</span>
          <span className="font-mono text-2xl font-bold text-zinc-50 mt-1 block">
            {list.length} Profiles
          </span>
        </div>
        <div className="p-5 bg-[#0d0d10] border-r border-b border-white/[0.12]">
          <span className="font-mono text-[10px] uppercase text-zinc-500 block">Avg. Engagement</span>
          <span className="font-mono text-2xl font-bold text-emerald-400 mt-1 block">{avgER === null ? '—' : `${avgER}%`}</span>
        </div>
        <div className="p-5 bg-[#0d0d10] border-r border-b border-white/[0.12]">
          <span className="font-mono text-[10px] uppercase text-zinc-500 block">Avg. Ad Posts</span>
          <span className="font-mono text-2xl font-bold text-amber-400 mt-1 block">{avgAdPct === null ? '—' : `${avgAdPct}%`}</span>
        </div>
      </div>
      )}

      {/* Leaderboard Table */}
      {list.length === 0 ? (
        <div className="bg-[#0d0d10] border border-white/[0.12] p-8 mb-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-rose-500 block mb-2">
            Seed This Benchmark
          </span>
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-zinc-50 mb-2">
            No {niche.title} profiles cached yet
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl mb-6">
            No profiles are cached in this category yet. Look up a public creator from this niche to help populate the index.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="/"
              className="px-5 py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-[0.05em] transition-colors"
            >
              Look Up a Public Creator
            </a>
            <a
              href="/niche"
              className="px-5 py-3 bg-[#09090b] hover:bg-zinc-900 text-zinc-100 font-bold text-xs uppercase tracking-[0.05em] border border-white/[0.12] transition-colors"
            >
              Browse Other Categories
            </a>
          </div>
        </div>
      ) : (
      <div className="surface-card overflow-hidden mb-10">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.12] bg-[#09090b] font-mono text-[11px] uppercase tracking-[0.06em] text-zinc-500">
                <th className="p-4">Account</th>
                <th className="p-4">Followers</th>
                <th className="p-4">Engagement</th>
                <th className="p-4">Ad Posts</th>
                <th className="p-4">Bio Link Type</th>
                <th className="p-4 text-right">Report</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.12] text-sm">
              {list.map((acc) => {
                const isReady = Number(acc.followers_count || 0) > 0;
                return (
                  <tr key={acc.username} className="hover:bg-[#0d0d10] transition-colors">
                    <td className="p-4">
                      <a
                        href={`/audit/${acc.username}`}
                        className="font-mono font-bold text-zinc-100 hover:text-rose-500 block transition-colors"
                      >
                        @{acc.username}
                      </a>
                      <span className="text-xs text-zinc-500">{acc.display_name}</span>
                    </td>
                    <td className="p-4 font-mono text-zinc-200 text-xs sm:text-sm">
                      {isReady ? Number(acc.followers_count).toLocaleString() : 'In Queue'}
                    </td>
                    <td className="p-4 font-mono font-bold text-emerald-400">
                      {isReady ? `${acc.engagement_rate}%` : '—'}
                    </td>
                    <td className="p-4 font-mono font-bold text-amber-400">
                      {isReady ? `${acc.ad_saturation_pct}%` : '—'}
                    </td>
                    <td className="p-4 text-xs text-zinc-400 max-w-xs truncate">
                      {acc.funnel_stack?.bio_platform || acc.funnel_stack?.primary_offer || 'Creator / Brand'}
                    </td>
                    <td className="p-4 text-right">
                      <a
                        href={`/audit/${acc.username}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#09090b] hover:bg-rose-600 text-zinc-100 hover:text-white text-xs font-bold border border-white/[0.12] transition-colors"
                      >
                        Open <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      )}

      {/* Category Suggested Tool */}
      <div className="mb-12 p-6 surface-card border-sky-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] px-2 py-0.5 bg-sky-500/10 text-sky-400 border border-sky-500/30">
              {nichePartner.badge}
            </span>
            <span className="text-[11px] text-zinc-500">Suggested for {niche.title}</span>
          </div>
          <h3 className="text-base font-bold text-zinc-100">{nichePartner.headline}</h3>
          <p className="text-xs text-zinc-400 max-w-2xl leading-relaxed">{nichePartner.description}</p>
        </div>
        <a
          href={nichePartner.url}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="px-4 py-2.5 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold whitespace-nowrap inline-flex items-center gap-1.5 transition-colors shrink-0"
        >
          {nichePartner.ctaText}
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Cross-Link All Categories */}
      <div className="border-t border-white/[0.12] pt-8">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.06em] text-zinc-400 mb-4">
          All 10 Categories
        </h2>
        <div className="flex flex-wrap gap-2">
          {Object.entries(NICHE_MAP).map(([key, val]) => (
            <a
              key={key}
              href={`/niche/${key}`}
              className={`px-3 py-1.5 text-xs font-medium border transition-colors ${
                key === slug
                  ? 'bg-zinc-100 border-zinc-100 text-zinc-950 font-bold'
                  : 'bg-[#09090b] border-white/[0.12] text-zinc-400 hover:text-zinc-100'
              }`}
            >
              {val.title}
            </a>
          ))}
        </div>
      </div>
    </div>
    </>
  );
}
