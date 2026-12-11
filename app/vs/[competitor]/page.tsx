import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Check, X, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AFFILIATE_LINKS } from '@/lib/affiliates';

const COMPETITORS: Record<string, {
  name: string;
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
    tagline: 'No-Login HypeAuditor Alternative for Brand Buyers & Agencies',
    painPoint: 'HypeAuditor places basic creator vetting behind annual enterprise contracts and sales demos. ViewInstaAnon provides immediate sponsorship saturation, brand conflict logs, and viral Reel hook breakdowns for $0 to start—and $19/mo for unlimited exports.',
    rows: [
      { feature: 'Starting Price', us: 'Free ($19/mo Unlimited)', them: '$299+/month (Annual Contract)' },
      { feature: 'Account / Sales Call Required', us: 'No Login, Instant Access', them: 'Mandatory Sales Demo' },
      { feature: 'Ad Saturation & Promo Code Log', us: 'Included on Every Report', them: 'Enterprise Tier Only' },
      { feature: 'Outlier Reel Hook Frameworks', us: 'Included', them: 'Not Available' },
      { feature: 'Link-in-Bio & DM Trigger Mapping', us: 'Included', them: 'Not Available' },
      { feature: 'White-Label Client Audit PDFs', us: '$49/mo Agency Plan', them: '$499+/mo Enterprise' },
    ],
    partnerTitle: 'Running $25K+ Multi-Platform Campaigns Across TikTok, YouTube & Instagram?',
    partnerDesc: 'Use ViewInstaAnon for rapid Instagram vetting, or explore HypeAuditor directly when you need full enterprise CRM outreach, contract payouts, and cross-platform audience fraud scoring.',
    partnerCta: 'Explore HypeAuditor',
    partnerUrl: AFFILIATE_LINKS.hypeauditor,
  },
  modash: {
    name: 'Modash',
    price: '$199+/mo',
    tagline: 'Lightweight Modash Alternative Built for Rapid Creator Vetting',
    painPoint: 'Modash is designed for massive enterprise rosters, forcing smaller agencies and D2C brands to pay $2,400+/year for discovery tools they rarely touch. Run side-by-side creator comparisons and spot competing brand deals in seconds.',
    rows: [
      { feature: 'Monthly Cost', us: 'Free / $19 Solo / $49 Agency', them: '$199–$299/month' },
      { feature: 'Public Profile Lookup', us: 'No Login or Seat Limits', them: 'Account & Seat Limits' },
      { feature: 'Competing Sponsor Conflict Log', us: 'Automated Extraction', them: 'Manual Feed Scrolling' },
      { feature: 'Side-by-Side Creator Comparison', us: 'Free Head-to-Head Tool', them: 'Paid Seat Required' },
      { feature: 'ManyChat DM Trigger Detection', us: 'Automatic', them: 'Not Available' },
    ],
    partnerTitle: 'Pair Creator Audits With Multi-Channel Scheduling & Client Reporting',
    partnerDesc: 'After vetting creators on ViewInstaAnon, manage your own Instagram, TikTok, and LinkedIn publishing calendars plus automated client reports in Metricool for free.',
    partnerCta: 'Try Metricool Free',
    partnerUrl: AFFILIATE_LINKS.metricool,
  },
  'sprout-social': {
    name: 'Sprout Social',
    price: '$249/seat/mo',
    tagline: 'Instagram Competitor Research Without Sprout Social Seat Fees',
    painPoint: 'Sprout Social requires connecting your own Meta business tokens via OAuth and charges per user seat. ViewInstaAnon lets your team study competitor Reel hooks and bio conversion routes without connecting a single social account.',
    rows: [
      { feature: 'OAuth / Meta Login Required', us: 'None (Public Data Only)', them: 'Mandatory Meta Connection' },
      { feature: 'Pricing Model', us: '$19/mo Flat (No Seat Fees)', them: '$249 per user / month' },
      { feature: '3x+ Outlier Reel Hook Frameworks', us: 'Included on Every Scan', them: 'Raw Engagement Charts Only' },
      { feature: 'Bio Infrastructure & DM Triggers', us: 'Included', them: 'Not Available' },
      { feature: 'Setup Time', us: 'Immediate', them: 'Multi-Day Onboarding' },
    ],
    partnerTitle: 'Skip $249/Seat Fees — Schedule & Report Across Channels for Free',
    partnerDesc: 'Combine ViewInstaAnon’s public competitor research with Metricool’s all-in-one social scheduler, inbox, and white-label analytics without per-seat pricing.',
    partnerCta: 'Start Free With Metricool',
    partnerUrl: AFFILIATE_LINKS.metricool,
  },
  'social-blade': {
    name: 'Social Blade',
    price: 'Legacy UI',
    tagline: 'Modern Social Blade Alternative With Sponsorship & Hook Analysis',
    painPoint: 'Social Blade only tracks raw follower deltas—it cannot show how a creator monetizes, which brands sponsor them, or which Reel hooks drove their reach spikes. ViewInstaAnon turns public profile data into structured media intelligence.',
    rows: [
      { feature: 'Sponsorship & Affiliate Disclosures', us: 'Full Brand & Code Detection', them: 'Not Available' },
      { feature: 'Outlier Hook Breakdowns', us: '3x+ Outlier Frameworks', them: 'Not Available' },
      { feature: 'Bio Funnel & DM Trigger Mapping', us: 'Stan Store / ManyChat Detection', them: 'Not Available' },
      { feature: 'White-Label Client Pitch PDFs', us: 'Clean Print & PDF Export', them: 'Ad-Supported Legacy Pages' },
      { feature: 'Interface & Speed', us: 'Modern Research Terminal', them: '2012 Legacy Tables' },
    ],
    partnerTitle: 'Scale Your Short-Form Output From Long-Form Video',
    partnerDesc: 'Turn podcasts, interviews, and product demos into vertical Instagram Reels automatically using automated clipping and hook scoring.',
    partnerCta: 'Try OpusClip Free',
    partnerUrl: AFFILIATE_LINKS.opusclip,
  },
};

type Props = { params: { competitor: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = COMPETITORS[params.competitor.toLowerCase()];
  if (!data) return { title: 'Software Comparison' };

  return {
    title: `${data.name} Alternative (2026) — ${data.tagline}`,
    description: data.painPoint,
    alternates: { canonical: `https://viewinstaanon.com/vs/${params.competitor.toLowerCase()}` },
  };
}

export default function CompetitorVsPage({ params }: Props) {
  const data = COMPETITORS[params.competitor.toLowerCase()];
  if (!data) notFound();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-3xl mb-12">
        <span className="font-mono text-[11px] uppercase tracking-wider text-rose-400 block mb-2">
          Platform Comparison • ViewInstaAnon vs. {data.name}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] text-zinc-50 mb-4 leading-[1.08]">
          A Practical {data.name} Alternative for Lean Teams
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
          {data.painPoint}
        </p>
      </div>

      {/* Comparison Matrix */}
      <div className="surface-card rounded-2xl overflow-hidden mb-10 shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] bg-[#09090b]/85">
                <th className="p-4 font-mono text-[11px] uppercase tracking-wider text-zinc-500">Capability</th>
                <th className="p-4 text-sm font-bold text-zinc-50">ViewInstaAnon</th>
                <th className="p-4 text-sm font-semibold text-zinc-400">
                  {data.name} <span className="font-mono text-xs text-zinc-500">({data.price})</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {data.rows.map((row, i) => (
                <tr key={i} className="hover:bg-white/[0.02] transition">
                  <td className="p-4 font-medium text-zinc-200">{row.feature}</td>
                  <td className="p-4 font-semibold text-emerald-400">
                    <span className="inline-flex items-center gap-2">
                      <Check className="w-4 h-4 shrink-0" /> {row.us}
                    </span>
                  </td>
                  <td className="p-4 text-zinc-400">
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

      {/* Companion Partner Stack Callout */}
      <div className="surface-card border-sky-500/20 rounded-2xl p-6 mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-400">
            Companion Workflow Stack
          </span>
          <h3 className="text-base font-bold text-zinc-100">{data.partnerTitle}</h3>
          <p className="text-xs text-zinc-400 max-w-2xl leading-relaxed">{data.partnerDesc}</p>
        </div>
        <a
          href={data.partnerUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold whitespace-nowrap inline-flex items-center gap-1.5 transition shrink-0"
        >
          {data.partnerCta}
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Direct Action Box */}
      <div className="surface-card border-rose-500/25 rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="text-xl font-bold text-zinc-50 mb-1.5">Run a Free Public Profile Lookup</h2>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
            Inspect sponsorship saturation, median Reel views, and bio funnel routing right now—no credit card or Instagram login required.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href="/"
            className="px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition"
          >
            Inspect an Account <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="/compare"
            className="px-5 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-zinc-100 font-semibold text-xs sm:text-sm border border-white/[0.1] transition"
          >
            Compare 2 Handles
          </a>
        </div>
      </div>
    </div>
  );
}
