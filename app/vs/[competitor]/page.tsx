import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Check, X, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AFFILIATE_LINKS } from '@/lib/affiliates';
import JsonLd from '@/components/JsonLd';
import TrackedAffiliateLink from '@/components/TrackedAffiliateLink';

const COMPETITORS: Record<string, {
  name: string;
  partnerKey: string;
  price: string;
  tagline: string;
  painPoint: string;
  rows: { feature: string; us: string; them: string }[];
  partnerTitle: string;
  partnerDesc: string;
  partnerCta: string;
  partnerUrl: string;
}> = {
  hypeauditor: {
    name: 'HypeAuditor',
    price: '$299+/mo',
    tagline: 'No-Login HypeAuditor Alternative for Brands & Small Teams',
    painPoint: 'HypeAuditor locks basic creator checks behind yearly contracts and sales calls. ViewInstaAnon runs a deep AI check on every public account — view consistency, ad load, caption hooks, and bio-link setup — free to start, and $19/mo for unlimited exports.',
    rows: [
      { feature: 'Starting Price', us: 'Free ($19/mo Unlimited)', them: '$299+/month (Annual Contract)' },
      { feature: 'Login or Sales Call Needed', us: 'No Login, Instant Lookups', them: 'Mandatory Sales Demo' },
      { feature: 'Deep AI Post Analysis', us: 'Reads Last 12 Posts: Hooks, Consistency & Ad Load', them: 'Raw Audience Scores' },
      { feature: 'Ad Posts & Promo Code Log', us: 'Included on Every Report', them: 'Enterprise Tier Only' },
      { feature: 'Top Reel Hook Breakdowns', us: 'Included', them: 'Not Available' },
      { feature: 'Bio Link & DM Trigger Check', us: 'Included', them: 'Not Available' },
      { feature: 'Branded Client PDFs', us: '$49/mo Agency Plan', them: '$499+/mo Enterprise' },
    ],
    partnerTitle: 'Running $25K+ Campaigns Across TikTok, YouTube & Instagram?',
    partnerDesc: 'Use ViewInstaAnon for fast Instagram checks, or check out HypeAuditor directly if you need full enterprise CRM outreach and cross-platform fraud scoring.',
    partnerCta: 'Explore HypeAuditor',
    partnerKey: 'hypeauditor',
    partnerUrl: AFFILIATE_LINKS.hypeauditor,
  },
  modash: {
    name: 'Modash',
    price: '$199+/mo',
    tagline: 'Simple Modash Alternative for Fast Creator Checks',
    painPoint: 'Modash is built for huge agency rosters, so smaller brands pay $2,400+/year for features they rarely open. ViewInstaAnon runs a deep AI check on any public account — view consistency, sponsor load, and hook patterns — then compares two accounts side by side in seconds.',
    rows: [
      { feature: 'Monthly Cost', us: 'Free / $19 Solo / $49 Agency', them: '$199–$299/month' },
      { feature: 'Public Profile Lookup', us: 'No Login or Seat Limits', them: 'Account & Seat Limits' },
      { feature: 'Deep AI Post Analysis', us: 'Reads Last 12 Posts: Hooks, Consistency & Ad Load', them: 'Search & Roster Filters' },
      { feature: 'Past Sponsor Conflict Check', us: 'Automatic Scan', them: 'Manual Scrolling' },
      { feature: 'Side-by-Side Comparison', us: 'Free Tool', them: 'Paid Seat Required' },
      { feature: 'Auto-DM Keyword Detection', us: 'Automatic', them: 'Not Available' },
    ],
    partnerTitle: 'Pair Account Checks With Easy Scheduling & Client Reports',
    partnerDesc: 'After checking creators on ViewInstaAnon, manage your Instagram, TikTok, and LinkedIn posts plus automated client reports in Metricool for free.',
    partnerCta: 'Try Metricool Free',
    partnerKey: 'metricool',
    partnerUrl: AFFILIATE_LINKS.metricool,
  },
  'sprout-social': {
    name: 'Sprout Social',
    price: '$249/seat/mo',
    tagline: 'Instagram Research Without Sprout Social Seat Fees',
    painPoint: 'Sprout Social makes you connect your own Meta business account and charges per person on your team. ViewInstaAnon needs no login at all — its AI reads a competitor\u2019s last 12 posts for view consistency, ad load, and the hooks behind their best Reels.',
    rows: [
      { feature: 'Instagram / Meta Login Needed', us: 'None (Public Data Only)', them: 'Mandatory Meta Connection' },
      { feature: 'Pricing', us: '$19/mo Flat (No Seat Fees)', them: '$249 per user / month' },
      { feature: 'Deep AI Post Analysis', us: 'Reads Last 12 Posts: Hooks, Consistency & Ad Load', them: 'Your Own Account Charts Only' },
      { feature: 'Standout Reel Hook Breakdowns', us: 'Included on Every Check', them: 'Raw Charts Only' },
      { feature: 'Bio Link & DM Triggers', us: 'Included', them: 'Not Available' },
      { feature: 'Setup Time', us: 'Instant', them: 'Multi-Day Onboarding' },
    ],
    partnerTitle: 'Skip $249/Seat Fees — Schedule & Report for Free',
    partnerDesc: 'Use ViewInstaAnon for public research alongside Metricool for free social scheduling, inbox management, and client reports.',
    partnerCta: 'Start Free With Metricool',
    partnerKey: 'metricool',
    partnerUrl: AFFILIATE_LINKS.metricool,
  },
  'social-blade': {
    name: 'Social Blade',
    price: 'Legacy UI',
    tagline: 'Modern Social Blade Alternative With Sponsor & Hook Info',
    painPoint: 'Social Blade only shows daily follower counts. It won\u2019t tell you who sponsors a creator, which Reel hooks drove their views, or whether those views hold up week after week. ViewInstaAnon\u2019s AI reads the last 12 posts and turns them into a clean, plain-English report.',
    rows: [
      { feature: 'Deep AI Post Analysis', us: 'Reads Last 12 Posts: Hooks, Consistency & Ad Load', them: 'Follower Counts Only' },
      { feature: 'Sponsor & Promo Code Scan', us: 'Full Brand & Code List', them: 'Not Available' },
      { feature: 'Top Hook Breakdowns', us: 'Included', them: 'Not Available' },
      { feature: 'Bio Link & DM Triggers', us: 'Stan Store / ManyChat Look', them: 'Not Available' },
      { feature: 'Client Pitch PDFs', us: 'Clean Print & PDF Export', them: 'Ad-Heavy Pages' },
      { feature: 'Look & Feel', us: 'Clean Modern Layout', them: 'Old Tables' },
    ],
    partnerTitle: 'Turn Long Videos Into Short Reels Faster',
    partnerDesc: 'Clip podcasts, interviews, and product demos into vertical Instagram Reels automatically with hook scoring.',
    partnerCta: 'Try OpusClip Free',
    partnerKey: 'opusclip',
    partnerUrl: AFFILIATE_LINKS.opusclip,
  },
};

type Props = { params: { competitor: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = COMPETITORS[params.competitor.toLowerCase()];
  if (!data) return { title: 'Tool Comparison' };

  return {
    title: `${data.name} Alternative (2026) — ${data.tagline}`,
    description: data.painPoint,
    openGraph: {
      title: `${data.name} Alternative (2026) — ${data.tagline}`,
      description: data.painPoint,
      url: `https://viewinstaanon.com/vs/${params.competitor.toLowerCase()}`,
      siteName: 'ViewInstaAnon',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${data.name} Alternative (2026) — ${data.tagline}`,
      description: data.painPoint,
    },
    alternates: { canonical: `https://viewinstaanon.com/vs/${params.competitor.toLowerCase()}` },
  };
}

export default function CompetitorVsPage({ params }: Props) {
  const data = COMPETITORS[params.competitor.toLowerCase()];
  if (!data) notFound();
  const faq = [
    {
      question: `Is ViewInstaAnon a free alternative to ${data.name}?`,
      answer: 'Yes. ViewInstaAnon offers free public account lookups and a side-by-side comparison tool. Paid plans offer additional features.',
    },
    {
      question: 'Do I need to connect my Instagram account to use ViewInstaAnon?',
      answer: 'No. You can research public Instagram accounts without connecting your own Instagram account.',
    },
  ];
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <JsonLd data={faqSchema} />
      <div className="max-w-3xl mb-12">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-rose-500 block mb-2">
          Comparison • ViewInstaAnon vs. {data.name}
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-zinc-50 mb-4 leading-[1.06]">
          A Simpler {data.name} Alternative for Lean Teams
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
          {data.painPoint}
        </p>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mt-4">
          Here is the difference in one line: basic viewers hand you raw follower counts, and legacy suites hand you raw charts. ViewInstaAnon runs a deep AI check on the creator&apos;s last 12 posts — it reads view consistency, how often they post ads, the caption hooks behind their best-performing Reels, and where their bio link sends people — then writes it up in plain English.
        </p>
      </div>

      {/* Comparison Matrix */}
      <div className="surface-card overflow-hidden mb-10">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.12] bg-[#09090b]">
                <th className="p-4 font-mono text-[11px] uppercase tracking-[0.06em] text-zinc-500">Feature</th>
                <th className="p-4 border-l border-white/[0.12] text-sm font-bold text-zinc-50">ViewInstaAnon</th>
                <th className="p-4 border-l border-white/[0.12] text-sm font-bold text-zinc-400">
                  {data.name} <span className="font-mono text-xs text-zinc-500">({data.price})</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.12] text-sm">
              {data.rows.map((row, i) => (
                <tr key={i} className="hover:bg-[#0d0d10] transition-colors">
                  <td className="p-4 font-medium text-zinc-200">{row.feature}</td>
                  <td className="p-4 border-l border-white/[0.12] font-bold text-emerald-400">
                    <span className="inline-flex items-center gap-2">
                      <Check className="w-4 h-4 shrink-0" /> {row.us}
                    </span>
                  </td>
                  <td className="p-4 border-l border-white/[0.12] text-zinc-400">
                    <span className="inline-flex items-center gap-2">
                      <X className="w-4 h-4 text-zinc-600 shrink-0" /> {row.them}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <section className="bg-[#0d0d10] border border-white/[0.12] p-6 mb-10">
        <h2 className="text-lg font-bold text-zinc-100 mb-5">Frequently Asked Questions</h2>
        <div className="space-y-5">
          {faq.map(({ question, answer }) => (
            <div key={question}>
              <h3 className="text-sm font-bold text-zinc-100 mb-1">{question}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Suggested Tool Callout */}
      <div className="surface-card border-sky-500/30 p-6 mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-sky-400">
            Suggested Tool
          </span>
          <h3 className="text-base font-bold text-zinc-100">{data.partnerTitle}</h3>
          <p className="text-xs text-zinc-400 max-w-2xl leading-relaxed">{data.partnerDesc}</p>
        </div>
        <TrackedAffiliateLink
          partner={data.partnerKey}
          href={data.partnerUrl}
          placement="vs_competitor_page"
          className="px-4 py-2.5 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold whitespace-nowrap inline-flex items-center gap-1.5 transition-colors shrink-0"
        >
          {data.partnerCta}
          <ArrowUpRight className="w-4 h-4" />
        </TrackedAffiliateLink>
      </div>

      {/* Direct Action Box */}
      <div className="surface-card border-rose-500/40 p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="text-xl font-bold text-zinc-50 mb-1.5">Look Up Any Public Account Free</h2>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
            Check ad load, typical views, and bio links right now—no credit card or Instagram login needed.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href="/"
            className="px-5 py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-[0.05em] inline-flex items-center gap-2 transition-colors"
          >
            Check an Account <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="/compare"
            className="px-5 py-3 bg-[#09090b] hover:bg-zinc-900 text-zinc-100 font-bold text-xs uppercase tracking-[0.05em] border border-white/[0.12] transition-colors"
          >
            Compare Two
          </a>
        </div>
      </div>
    </div>
  );
}
