import { Metadata } from 'next';
import { supabaseAdmin } from '@/lib/supabase';
import { ArrowUpRight } from 'lucide-react';

export const revalidate = 600;

export const metadata: Metadata = {
  title: 'Instagram Industry Benchmarks & Category Indexes (2026)',
  description:
    'Compare average Instagram engagement rates, sponsorship ad saturation, and link-in-bio monetization stacks across 10 creator and D2C categories.',
  alternates: { canonical: 'https://viewinstaanon.com/niche' },
};

const CATEGORIES = [
  {
    slug: 'd2c-fitness-supplements',
    title: 'D2C Fitness & Supplements',
    summary: 'Athletes, supplement sponsors, and high-retention training Reel formats.',
  },
  {
    slug: 'skincare-beauty-cosmetics',
    title: 'Skincare, Beauty & Cosmetics',
    summary: 'Dermatologists, cosmetic founders, and affiliate storefront conversion routes.',
  },
  {
    slug: 'b2b-saas-ai-tools',
    title: 'B2B SaaS & AI Tools',
    summary: 'AI educators, software founders, and newsletter/trial acquisition funnels.',
  },
  {
    slug: 'ecommerce-fashion-apparel',
    title: 'Ecommerce Fashion & Apparel',
    summary: 'Apparel labels, styling creators, and seasonal campaign ad saturation.',
  },
  {
    slug: 'personal-finance-investing',
    title: 'Personal Finance & Investing',
    summary: 'Financial educators, affiliate disclosures, and comment-to-DM lead triggers.',
  },
  {
    slug: 'real-estate-architecture',
    title: 'Real Estate & Architecture',
    summary: 'Luxury brokers, commercial operators, and architectural design studios.',
  },
  {
    slug: 'food-beverage-coffee-brands',
    title: 'Food, Beverage & Coffee Brands',
    summary: 'CPG food brands, specialty roasters, and high-save recipe hook patterns.',
  },
  {
    slug: 'pet-care-accessories',
    title: 'Pet Care & Accessories',
    summary: 'D2C pet brands, merchandise storefronts, and recurring sponsor deals.',
  },
  {
    slug: 'digital-marketing-growth-agencies',
    title: 'Digital Marketing & Growth Agencies',
    summary: 'Agency operators, carousel frameworks, and B2B inbound DM funnels.',
  },
  {
    slug: 'productivity-creator-economy-educators',
    title: 'Productivity & Creator Economy Educators',
    summary: 'Template creators, cohort instructors, and creator-economy leaders.',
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
        <span className="font-mono text-[11px] uppercase tracking-wider text-rose-400 block mb-2">
          Category Research Directory
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] text-zinc-50 mb-4 leading-[1.08]">
          2026 Instagram Industry Benchmarks
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
          Select an industry vertical to inspect median engagement rates, paid sponsorship saturation, and top-performing creator accounts.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CATEGORIES.map((cat) => {
          const indexedCount = countByNiche[cat.title] || 0;
          return (
            <a
              key={cat.slug}
              href={`/niche/${cat.slug}`}
              className="group surface-card surface-card-hover p-6 rounded-2xl flex items-start justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-base font-bold text-zinc-100 group-hover:text-rose-400 transition">
                    {cat.title}
                  </h2>
                  {indexedCount > 0 && (
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.04] text-zinc-400 border border-white/[0.07]">
                      {indexedCount} indexed
                    </span>
                  )}
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">{cat.summary}</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-zinc-200 transition shrink-0 mt-1" />
            </a>
          );
        })}
      </div>
    </div>
  );
}
