import { Metadata } from 'next';
import { supabaseAdmin } from '@/lib/supabase';
import { ArrowUpRight } from 'lucide-react';

export const revalidate = 600;

export const metadata: Metadata = {
  title: 'Instagram Category Benchmarks (2026)',
  description:
    'See average engagement rates, ad load, and bio links across 10 Instagram creator and brand categories.',
  alternates: { canonical: 'https://viewinstaanon.com/niche' },
};

const CATEGORIES = [
  {
    slug: 'd2c-fitness-supplements',
    title: 'D2C Fitness & Supplements',
    summary: 'Athletes, supplement sponsors, and training Reel hooks that hold attention.',
  },
  {
    slug: 'skincare-beauty-cosmetics',
    title: 'Skincare, Beauty & Cosmetics',
    summary: 'Dermatologists, brand founders, and affiliate storefront setups.',
  },
  {
    slug: 'b2b-saas-ai-tools',
    title: 'B2B SaaS & AI Tools',
    summary: 'AI educators, software founders, and newsletter or trial sign-up funnels.',
  },
  {
    slug: 'ecommerce-fashion-apparel',
    title: 'Ecommerce Fashion & Apparel',
    summary: 'Clothing brands, stylists, and how often they run paid promos.',
  },
  {
    slug: 'personal-finance-investing',
    title: 'Personal Finance & Investing',
    summary: 'Money educators, #ad disclosures, and comment prompts that start DMs.',
  },
  {
    slug: 'real-estate-architecture',
    title: 'Real Estate & Architecture',
    summary: 'Brokers, commercial investors, and design studios.',
  },
  {
    slug: 'food-beverage-coffee-brands',
    title: 'Food, Beverage & Coffee Brands',
    summary: 'Food brands, coffee roasters, and high-save recipe hooks.',
  },
  {
    slug: 'pet-care-accessories',
    title: 'Pet Care & Accessories',
    summary: 'Pet brands, merch stores, and recurring sponsor deals.',
  },
  {
    slug: 'digital-marketing-growth-agencies',
    title: 'Digital Marketing & Growth Agencies',
    summary: 'Agency owners, carousel posts, and DM lead magnets.',
  },
  {
    slug: 'productivity-creator-economy-educators',
    title: 'Productivity & Creator Economy Educators',
    summary: 'Template sellers, course creators, and creator-economy leaders.',
  },
];

export default async function NicheIndexHubPage() {
  const { data: counts } = await supabaseAdmin
    .from('audits')
    .select('niche')
    .gt('followers_count', 0);

  const countByNiche: Record<string, number> = {};
  (counts || []).forEach((row) => {
    if (row.niche) {
      countByNiche[row.niche] = (countByNiche[row.niche] || 0) + 1;
    }
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-3xl mb-12">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-rose-500 block mb-2">
          Category Directory
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-zinc-50 mb-4 leading-[1.06]">
          2026 Instagram Benchmarks by Category
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
          Pick a category to see typical engagement rates, how often creators post ads, and the top accounts we&apos;ve checked so far.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/[0.12]">
        {CATEGORIES.map((cat) => {
          const indexedCount = countByNiche[cat.title] || 0;
          return (
            <a
              key={cat.slug}
              href={`/niche/${cat.slug}`}
              className="group p-6 bg-[#09090b] hover:bg-[#0d0d10] border-r border-b border-white/[0.12] transition-colors flex items-start justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-base font-bold text-zinc-100 group-hover:text-rose-500 transition-colors">
                    {cat.title}
                  </h2>
                  {indexedCount > 0 && (
                    <span className="font-mono text-[10px] uppercase px-2 py-0.5 bg-[#0d0d10] text-zinc-400 border border-white/[0.12]">
                      {indexedCount} checked
                    </span>
                  )}
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">{cat.summary}</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-zinc-200 transition-colors shrink-0 mt-1" />
            </a>
          );
        })}
      </div>
    </div>
  );
}
