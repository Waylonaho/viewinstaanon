import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { supabaseAdmin } from '@/lib/supabase';
import { ArrowUpRight } from 'lucide-react';
import { getDynamicAffiliateRecommendation } from '@/lib/affiliates';

const NICHE_MAP: Record<string, { title: string; dbName: string; summary: string }> = {
  'd2c-fitness-supplements': {
    title: 'D2C Fitness & Supplements',
    dbName: 'D2C Fitness & Supplements',
    summary: 'Benchmark engagement rates, supplement sponsorship frequency, and top-performing fitness Reel hooks across athletes and D2C brands.',
  },
  'skincare-beauty-cosmetics': {
    title: 'Skincare, Beauty & Cosmetics',
    dbName: 'Skincare, Beauty & Cosmetics',
    summary: 'Review creator brand partnerships, affiliate storefronts, and high-converting beauty tutorial hooks across dermatologists and founders.',
  },
  'b2b-saas-ai-tools': {
    title: 'B2B SaaS & AI Tools',
    dbName: 'B2B SaaS & AI Tools',
    summary: 'Analyze how AI educators, developer advocates, and SaaS companies convert Instagram Reels into software trials and newsletter subscribers.',
  },
  'ecommerce-fashion-apparel': {
    title: 'Ecommerce Fashion & Apparel',
    dbName: 'Ecommerce Fashion & Apparel',
    summary: 'Compare organic engagement against promotional ad load across global fashion houses and high-growth D2C apparel creators.',
  },
  'personal-finance-investing': {
    title: 'Personal Finance & Investing',
    dbName: 'Personal Finance & Investing',
    summary: 'Inspect affiliate product disclosures, course funnels, and comment-to-DM keyword triggers across leading personal finance educators.',
  },
  'real-estate-architecture': {
    title: 'Real Estate & Architecture',
    dbName: 'Real Estate & Architecture',
    summary: 'Benchmark luxury real estate brokers, commercial investors, and architectural studios on Instagram engagement and lead-capture funnels.',
  },
  'food-beverage-coffee-brands': {
    title: 'Food, Beverage & Coffee Brands',
    dbName: 'Food, Beverage & Coffee Brands',
    summary: 'Explore recipe hook structures, cookbook launches, and CPG brand partnerships across specialty coffee and culinary creators.',
  },
  'pet-care-accessories': {
    title: 'Pet Care & Accessories',
    dbName: 'Pet Care & Accessories',
    summary: 'Evaluate audience buying intent, D2C pet merchandise stores, and sponsored brand frequency among top pet accounts.',
  },
  'digital-marketing-growth-agencies': {
    title: 'Digital Marketing & Growth Agencies',
    dbName: 'Digital Marketing & Growth Agencies',
    summary: 'See which agency founders and SaaS marketing platforms perform best on Instagram using carousel frameworks and DM lead magnets.',
  },
  'productivity-creator-economy-educators': {
    title: 'Productivity & Creator Economy Educators',
    dbName: 'Productivity & Creator Economy Educators',
    summary: 'Examine Notion template sellers, cohort educators, and creator-economy leaders on bio conversion routes and outlier hooks.',
  },
};

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const niche = NICHE_MAP[params.slug.toLowerCase()];
  if (!niche) return { title: 'Instagram Industry Benchmarks' };

  return {
    title: `${niche.title} Instagram Benchmarks & Top Accounts (2026)`,
    description: niche.summary,
    alternates: { canonical: `https://viewinstaanon.com/niche/${params.slug.toLowerCase()}` },
  };
}

export default async function NicheLeaderboardPage({ params }: Props) {
  const slug = params.slug.toLowerCase();
  const niche = NICHE_MAP[slug];
  if (!niche) notFound();

  const { data: accounts } = await supabaseAdmin
    .from('audits')
    .select('username, display_name, followers_count, engagement_rate, ad_saturation_pct, funnel_stack')
    .eq('niche', niche.dbName)
    .order('followers_count', { ascending: false })
    .limit(60);

  const list = accounts || [];
  const enriched = list.filter((a) => Number(a.followers_count || 0) > 0);
  const avgER =
    enriched.length > 0
      ? (enriched.reduce((sum, a) => sum + Number(a.engagement_rate || 0), 0) / enriched.length).toFixed(2)
      : '2.40';
  const avgAdPct =
    enriched.length > 0
      ? Math.round(enriched.reduce((sum, a) => sum + Number(a.ad_saturation_pct || 0), 0) / enriched.length)
      : 19;

  const nichePartner = getDynamicAffiliateRecommendation({
    niche: niche.dbName,
    engagement_rate: Number(avgER),
    ad_saturation_pct: avgAdPct,
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <nav className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
        <a href="/" className="hover:text-zinc-200 transition">Home</a>
        <span>/</span>
        <a href="/niche" className="hover:text-zinc-200 transition">Industry Indexes</a>
        <span>/</span>
        <span className="text-zinc-300">{niche.title}</span>
      </nav>

      <div className="max-w-3xl mb-10">
        <span className="font-mono text-[11px] uppercase tracking-wider text-rose-400 block mb-2">
          2026 Category Benchmark Report
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] text-zinc-50 mb-4 leading-[1.08]">
          {niche.title}
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
          {niche.summary}
        </p>
      </div>

      {/* Niche Benchmark Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <div className="surface-card p-5 rounded-2xl">
          <span className="text-xs text-zinc-500 block">Indexed Accounts</span>
          <span className="font-mono text-2xl font-extrabold text-zinc-50 mt-1 block">
            {list.length} Profiles
          </span>
        </div>
        <div className="surface-card p-5 rounded-2xl">
          <span className="text-xs text-zinc-500 block">Category Avg. Engagement</span>
          <span className="font-mono text-2xl font-extrabold text-emerald-400 mt-1 block">{avgER}%</span>
        </div>
        <div className="surface-card p-5 rounded-2xl">
          <span className="text-xs text-zinc-500 block">Category Avg. Ad Saturation</span>
          <span className="font-mono text-2xl font-extrabold text-amber-400 mt-1 block">{avgAdPct}%</span>
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="surface-card rounded-2xl overflow-hidden mb-10">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.07] bg-[#09090b]/80 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                <th className="p-4">Creator / Brand</th>
                <th className="p-4">Audience</th>
                <th className="p-4">Engagement</th>
                <th className="p-4">Ad Load</th>
                <th className="p-4">Primary Funnel Stack</th>
                <th className="p-4 text-right">Report</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {list.map((acc) => {
                const isReady = Number(acc.followers_count || 0) > 0;
                return (
                  <tr key={acc.username} className="hover:bg-white/[0.02] transition">
                    <td className="p-4">
                      <a
                        href={`/audit/${acc.username}`}
                        className="font-mono font-bold text-zinc-100 hover:text-rose-400 block transition"
                      >
                        @{acc.username}
                      </a>
                      <span className="text-xs text-zinc-500">{acc.display_name}</span>
                    </td>
                    <td className="p-4 font-mono text-zinc-200 text-xs sm:text-sm">
                      {isReady ? Number(acc.followers_count).toLocaleString() : 'Queued'}
                    </td>
                    <td className="p-4 font-mono font-semibold text-emerald-400">
                      {isReady ? `${acc.engagement_rate}%` : '—'}
                    </td>
                    <td className="p-4 font-mono font-semibold text-amber-400">
                      {isReady ? `${acc.ad_saturation_pct}%` : '—'}
                    </td>
                    <td className="p-4 text-xs text-zinc-400 max-w-xs truncate">
                      {acc.funnel_stack?.bio_platform || acc.funnel_stack?.primary_offer || 'Creator / Brand'}
                    </td>
                    <td className="p-4 text-right">
                      <a
                        href={`/audit/${acc.username}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-rose-600 text-zinc-100 hover:text-white text-xs font-semibold transition"
                      >
                        Inspect <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Niche-Specific Recommended SaaS Partner Card */}
      <div className="mb-12 p-6 rounded-2xl surface-card border-sky-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
              {nichePartner.badge}
            </span>
            <span className="text-[11px] text-zinc-500">{niche.title} Workflow Stack</span>
          </div>
          <h3 className="text-base font-bold text-zinc-100">{nichePartner.headline}</h3>
          <p className="text-xs text-zinc-400 max-w-2xl leading-relaxed">{nichePartner.description}</p>
        </div>
        <a
          href={nichePartner.url}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold whitespace-nowrap inline-flex items-center gap-1.5 transition shrink-0"
        >
          {nichePartner.ctaText}
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Cross-Link All Niche Indexes */}
      <div className="border-t border-white/[0.07] pt-8">
        <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-4">
          All 10 Industry Benchmark Indexes
        </h2>
        <div className="flex flex-wrap gap-2">
          {Object.entries(NICHE_MAP).map(([key, val]) => (
            <a
              key={key}
              href={`/niche/${key}`}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                key === slug
                  ? 'bg-zinc-100 border-zinc-100 text-zinc-950 font-semibold'
                  : 'surface-card text-zinc-400 hover:text-zinc-100'
              }`}
            >
              {val.title}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
