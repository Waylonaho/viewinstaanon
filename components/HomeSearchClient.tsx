'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Clock, CheckCircle2 } from 'lucide-react';
import {
  SponsorshipDiagram,
  OutlierCurveDiagram,
  FunnelTopologyDiagram,
} from '@/components/PillarIllustrations';

const SAMPLE_PROFILES = [
  {
    handle: 'hubermanlab',
    name: 'Andrew Huberman, Ph.D.',
    niche: 'Health & Neuroscience',
    followers: '7.1M',
    er: '2.84%',
    medianViews: '842,000',
    rateRange: '$28,500–$42,000',
    adLoad: '14%',
    funnel: 'hubermanlab.com • Newsletter + Podcast',
    sponsors: ['AG1', 'Eight Sleep', 'LMNT'],
    outlierHook: '"Three protocols that shift circadian cortisol within 72 hours..."',
    outlierMult: '3.6x',
    bars: [42, 48, 39, 94, 51, 45, 62, 49, 88, 53, 47, 58],
  },
  {
    handle: 'hormozi',
    name: 'Alex Hormozi',
    niche: 'B2B Growth & Acquisition',
    followers: '3.4M',
    er: '3.92%',
    medianViews: '615,000',
    rateRange: '$24,000–$36,500',
    adLoad: '6%',
    funnel: 'acquisition.com • ManyChat ("BOOK", "SCALE")',
    sponsors: ['Skool (Portfolio)', 'Acquisition.com'],
    outlierHook: '"If I had to build a $100k/mo service business from zero in 30 days..."',
    outlierMult: '4.2x',
    bars: [50, 55, 48, 52, 98, 61, 57, 64, 53, 89, 59, 63],
  },
  {
    handle: 'cbum',
    name: 'Chris Bumstead',
    niche: 'D2C Fitness & Supplements',
    followers: '25.8M',
    er: '3.15%',
    medianViews: '2,410,000',
    rateRange: '$55,000–$82,000',
    adLoad: '22%',
    funnel: 'getrawnutrition.com • Direct DTC Store',
    sponsors: ['Raw Nutrition', 'Bum Energy', 'Gymshark'],
    outlierHook: '"Six weeks out—what actually changes when carbs drop below 150g..."',
    outlierMult: '3.1x',
    bars: [60, 54, 86, 58, 62, 51, 92, 65, 59, 63, 78, 61],
  },
];

export default function HomeSearchClient({ featuredAudits }: { featuredAudits: any[] }) {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [sampleIdx, setSampleIdx] = useState(0);
  const [previewTab, setPreviewTab] = useState<'sponsors' | 'outliers' | 'funnel'>('sponsors');

  const [rateLimitData, setRateLimitData] = useState<{
    username: string;
    avg_engagement_rate: string;
    avg_ad_saturation_pct: number;
    indexed_profiles_count: number;
  } | null>(null);
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifySending, setNotifySending] = useState(false);
  const [notifySentMessage, setNotifySentMessage] = useState('');
  const [notifyError, setNotifyError] = useState('');

  const router = useRouter();
  const activeSample = SAMPLE_PROFILES[sampleIdx];

  async function runAuditLookup(targetHandle: string) {
    const clean = targetHandle.trim().replace(/^@/, '').toLowerCase();
    if (!clean) return;

    setUsername(clean);
    setLoading(true);
    setError('');
    setRateLimitData(null);
    setNotifySentMessage('');
    setNotifyError('');

    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: clean }),
      });
      const data = await res.json();

      if (res.status === 202 && data.rate_limited) {
        setRateLimitData({
          username: data.username || clean,
          avg_engagement_rate: data.benchmarks?.avg_engagement_rate || '2.45',
          avg_ad_saturation_pct: data.benchmarks?.avg_ad_saturation_pct ?? 18,
          indexed_profiles_count: data.benchmarks?.indexed_profiles_count || 0,
        });
        setLoading(false);
        return;
      }

      if (!res.ok) {
        setError(data.error || 'Could not retrieve public data for this profile.');
        setLoading(false);
        return;
      }

      router.push(`/audit/${clean}`);
    } catch {
      setError('Connection interrupted. Please try again.');
      setLoading(false);
    }
  }

  async function handleAudit(e: React.FormEvent) {
    e.preventDefault();
    await runAuditLookup(username);
  }

  async function handleQueueNotify(e: React.FormEvent) {
    e.preventDefault();
    if (!rateLimitData || !notifyEmail.trim()) return;

    setNotifySending(true);
    setNotifyError('');

    try {
      const res = await fetch('/api/audit-notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: notifyEmail.trim(),
          username: rateLimitData.username,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNotifyError(data.error || 'Could not save notification request.');
      } else {
        setNotifySentMessage(
          data.message || `Queued @${rateLimitData.username}. We will email your report once complete.`
        );
        setNotifyEmail('');
      }
    } catch {
      setNotifyError('Network error. Please try again.');
    } finally {
      setNotifySending(false);
    }
  }

  return (
    <div className="w-full">
      {/* Full-Bleed Hairline Hero Grid */}
      <section className="w-full border-b border-white/[0.09]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Editorial Headline & Search */}
          <div className="lg:col-span-6 px-4 sm:px-6 lg:pr-12 py-12 sm:py-16 lg:py-20 lg:border-r border-white/[0.09] space-y-7">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-rose-600" />
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-400">
                Media Buying &amp; Creator Research
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-zinc-50 leading-[1.06]">
              Check what a creator actually delivers before you sign the invoice.
            </h1>

            <p className="text-zinc-400 text-[15px] sm:text-base leading-relaxed max-w-lg">
              Review historical brand deals, last-12 median Reel views, and bio checkout links—without connecting an Instagram account.
            </p>

            {/* Sharp Search Form */}
            <form
              onSubmit={handleAudit}
              className="flex flex-col sm:flex-row border border-white/[0.16] bg-[#111114]"
            >
              <div className="relative flex-1 flex items-center border-b sm:border-b-0 sm:border-r border-white/[0.12]">
                <span className="pl-4 font-mono text-zinc-500 text-sm select-none">@</span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter public handle..."
                  required
                  className="w-full pl-2 pr-4 py-3.5 bg-transparent text-zinc-100 placeholder-zinc-500 focus:outline-none text-sm font-medium"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white font-bold px-7 py-3.5 transition-colors text-xs uppercase tracking-[0.06em] shrink-0 cursor-pointer"
              >
                {loading ? 'Indexing...' : 'Inspect'}
              </button>
            </form>

            {/* Sample Quick Links */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-zinc-500">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>Samples:</span>
                {['hubermanlab', 'hormozi', 'cbum'].map((handle) => (
                  <button
                    key={handle}
                    type="button"
                    onClick={() => runAuditLookup(handle)}
                    disabled={loading}
                    className="font-mono text-[11px] text-zinc-300 hover:text-rose-400 underline decoration-zinc-700 underline-offset-4 transition-colors cursor-pointer"
                  >
                    @{handle}
                  </button>
                ))}
              </div>
              <a
                href="/compare"
                className="text-zinc-300 hover:text-white underline decoration-zinc-700 underline-offset-4 transition-colors"
              >
                Compare two accounts
              </a>
            </div>

            {error && (
              <div className="p-3.5 bg-rose-950/30 border border-rose-500/40 text-rose-200 text-xs">
                {error}
              </div>
            )}

            {rateLimitData && (
              <div className="surface-card border-amber-500/40 p-5 space-y-4">
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h2 className="text-sm font-bold text-zinc-100">
                      @{rateLimitData.username} is queued for live indexing
                    </h2>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Instagram temporarily throttled real-time collection for this handle. While the worker finishes pulling the feed, compare against current cross-niche baselines:
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 border border-white/[0.09] bg-[#09090b]">
                  <div className="p-3 border-r border-white/[0.09]">
                    <span className="font-mono text-[10px] uppercase text-zinc-500 block">Index Avg. ER</span>
                    <span className="font-mono text-base font-bold text-emerald-400">
                      {rateLimitData.avg_engagement_rate}%
                    </span>
                  </div>
                  <div className="p-3">
                    <span className="font-mono text-[10px] uppercase text-zinc-500 block">Index Ad Load</span>
                    <span className="font-mono text-base font-bold text-zinc-100">
                      {rateLimitData.avg_ad_saturation_pct}%
                    </span>
                  </div>
                </div>

                {notifySentMessage ? (
                  <div className="p-3 bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{notifySentMessage}</span>
                  </div>
                ) : (
                  <form onSubmit={handleQueueNotify} className="space-y-2">
                    <label className="text-[11px] font-medium text-zinc-300 block">
                      Email me the completed @{rateLimitData.username} report:
                    </label>
                    <div className="flex flex-col sm:flex-row border border-white/[0.14] bg-[#09090b]">
                      <input
                        type="email"
                        required
                        value={notifyEmail}
                        onChange={(e) => setNotifyEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="flex-1 px-3 py-2 bg-transparent text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={notifySending}
                        className="px-4 py-2 bg-zinc-100 hover:bg-white disabled:opacity-50 text-zinc-950 font-bold text-[11px] uppercase tracking-[0.04em] whitespace-nowrap transition-colors cursor-pointer"
                      >
                        {notifySending ? 'Saving...' : 'Notify Me'}
                      </button>
                    </div>
                    {notifyError && <p className="text-xs text-rose-400">{notifyError}</p>}
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Sharp Anchored Report Ledger */}
          <div className="lg:col-span-6 px-4 sm:px-6 lg:pl-12 py-10 lg:py-16 bg-[#0d0d10] flex flex-col justify-between">
            <div>
              {/* Top Switcher Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/[0.09]">
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500">
                  Live Snapshot
                </span>
                <div className="flex border border-white/[0.1]">
                  {SAMPLE_PROFILES.map((s, idx) => (
                    <button
                      key={s.handle}
                      type="button"
                      onClick={() => setSampleIdx(idx)}
                      className={`font-mono text-[11px] px-2.5 py-1 transition-colors cursor-pointer border-r last:border-r-0 border-white/[0.1] ${
                        sampleIdx === idx
                          ? 'bg-zinc-100 text-zinc-950 font-bold'
                          : 'bg-[#09090b] text-zinc-400 hover:text-zinc-100'
                      }`}
                    >
                      @{s.handle}
                    </button>
                  ))}
                </div>
              </div>

              {/* Account Identity Row */}
              <div className="flex items-start justify-between gap-4 py-5 border-b border-white/[0.09]">
                <div>
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span className="font-mono text-lg font-bold text-zinc-50">
                      @{activeSample.handle}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-zinc-400">
                      [{activeSample.niche}]
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 mt-0.5">{activeSample.name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => runAuditLookup(activeSample.handle)}
                  className="font-mono text-[11px] uppercase tracking-[0.06em] text-rose-500 hover:text-rose-400 underline underline-offset-4 shrink-0 cursor-pointer"
                >
                  Open Report
                </button>
              </div>

              {/* Asymmetric Dominant Valuation + Secondary Ledger */}
              <div className="py-5 border-b border-white/[0.09]">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-500 block mb-1">
                  Estimated Single Post Value
                </span>
                <div className="font-mono text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-zinc-50">
                  {activeSample.rateRange}
                </div>
              </div>

              <div className="grid grid-cols-3 border-b border-white/[0.09]">
                <div className="py-3.5 pr-3 border-r border-white/[0.09]">
                  <span className="font-mono text-[10px] uppercase text-zinc-500 block">Followers</span>
                  <span className="font-mono text-sm font-bold text-zinc-100">{activeSample.followers}</span>
                </div>
                <div className="py-3.5 px-3 border-r border-white/[0.09]">
                  <span className="font-mono text-[10px] uppercase text-zinc-500 block">Median Views</span>
                  <span className="font-mono text-sm font-bold text-zinc-100">{activeSample.medianViews}</span>
                </div>
                <div className="py-3.5 pl-3">
                  <span className="font-mono text-[10px] uppercase text-zinc-500 block">Engagement</span>
                  <span className="font-mono text-sm font-bold text-emerald-400">{activeSample.er}</span>
                </div>
              </div>

              {/* Razor-Sharp 12-Post Bar Chart */}
              <div className="py-5 border-b border-white/[0.09]">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.06em] text-zinc-500 mb-3">
                  <span>Last-12 Post Reach</span>
                  <span>Ad Load: {activeSample.adLoad}</span>
                </div>
                <div className="h-14 flex items-end gap-1.5 border-b border-white/[0.2] pb-px">
                  {activeSample.bars.map((val, i) => (
                    <div
                      key={i}
                      style={{ height: `${val}%` }}
                      className={`flex-1 transition-all duration-200 ${
                        val >= 85 ? 'bg-emerald-500' : 'bg-zinc-700'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Sub-Tab Selector */}
              <div className="flex border-b border-white/[0.09]">
                {(
                  [
                    { id: 'sponsors', label: 'Partners' },
                    { id: 'outliers', label: 'Outlier Hook' },
                    { id: 'funnel', label: 'Funnel Route' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setPreviewTab(t.id)}
                    className={`font-mono text-[11px] uppercase tracking-[0.05em] px-3.5 py-2.5 border-r border-white/[0.09] transition-colors cursor-pointer ${
                      previewTab === t.id
                        ? 'bg-[#16161a] text-zinc-50 font-bold'
                        : 'text-zinc-500 hover:text-zinc-200'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="pt-4 text-xs min-h-[56px]">
                {previewTab === 'sponsors' && (
                  <p className="font-mono text-[11px] text-zinc-300">
                    <span className="text-zinc-500 mr-2">Detected:</span>
                    {activeSample.sponsors.join('  /  ')}
                  </p>
                )}
                {previewTab === 'outliers' && (
                  <div className="space-y-1">
                    <span className="font-mono text-[11px] text-emerald-400 font-bold">
                      {activeSample.outlierMult} baseline engagement
                    </span>
                    <p className="text-zinc-300">{activeSample.outlierHook}</p>
                  </div>
                )}
                {previewTab === 'funnel' && (
                  <p className="font-mono text-[11px] text-sky-400">
                    {activeSample.funnel}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Strip */}
      <div className="w-full border-b border-white/[0.09] bg-[#0c0c0e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.06em] text-zinc-400">
          <span className="text-zinc-500">Methodology</span>
          <span>12-Post Median Views</span>
          <span>Caption Disclosure Scan</span>
          <span>Bio Link &amp; DM Trigger Logs</span>
          <span>No Account Login</span>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Recently Indexed Public Reports */}
        {featuredAudits.length > 0 && (
          <section className="pt-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-white/[0.09] mb-6">
              <div>
                <h2 className="text-xl font-bold text-zinc-50">
                  Recently Indexed Reports
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Public accounts pulled for sponsor history, engagement velocity, and bio routing.
                </p>
              </div>
              <a
                href="/compare"
                className="font-mono text-[11px] uppercase tracking-[0.06em] text-zinc-300 hover:text-white underline underline-offset-4"
              >
                Compare two accounts
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/[0.09]">
              {featuredAudits.map((item) => (
                <a
                  key={item.username}
                  href={`/audit/${item.username}`}
                  className="group p-5 bg-[#09090b] hover:bg-[#111114] border-r border-b border-white/[0.09] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <span className="font-mono font-bold text-zinc-100 text-sm group-hover:text-rose-500 transition-colors">
                        @{item.username}
                      </span>
                      <span className="font-mono text-[10px] uppercase text-zinc-500 truncate max-w-[140px]">
                        {item.niche || 'Creator'}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 truncate mb-5">{item.display_name}</p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/[0.07] font-mono text-xs">
                    <span className="text-zinc-400">
                      {Number(item.followers_count || 0).toLocaleString()} followers
                    </span>
                    <span className="text-emerald-400 font-bold">
                      {item.engagement_rate || 0}% ER
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Research Pillars */}
        <section className="pt-20">
          <div className="max-w-2xl pb-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500 block mb-2">
              How the Data Works
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-50">
              Three checks that separate real media value from vanity follower counts.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-white/[0.09]">
            <div className="p-6 bg-[#111114] border-r border-b border-white/[0.09]">
              <SponsorshipDiagram />
              <h3 className="text-base font-bold text-zinc-100 mb-2">
                Paid Saturation &amp; Brand Conflicts
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                We scan recent captions, #ad disclosures, and promo codes to see how much of a feed is paid inventory—and catch competitor deals before you book.
              </p>
            </div>

            <div className="p-6 bg-[#111114] border-r border-b border-white/[0.09]">
              <OutlierCurveDiagram />
              <h3 className="text-base font-bold text-zinc-100 mb-2">
                Median Reach &amp; Outlier Hooks
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                One viral Reel can inflate an average by 10x. We price posts off last-12 median views and pull the opening hooks driving 3x+ spikes above baseline.
              </p>
            </div>

            <div className="p-6 bg-[#111114] border-r border-b border-white/[0.09]">
              <FunnelTopologyDiagram />
              <h3 className="text-base font-bold text-zinc-100 mb-2">
                Bio Checkout &amp; DM Trigger Mapping
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                See whether traffic routes through Stan Store, Shopify, Kajabi, or comment-to-DM keyword automations—along with the exact words used to trigger them.
              </p>
            </div>
          </div>
        </section>

        {/* Browser Utilities */}
        <section className="pt-20">
          <div className="pb-4 border-b border-white/[0.09]">
            <h2 className="text-lg font-bold text-zinc-100">Free Browser Utilities</h2>
            <p className="text-xs text-zinc-400 mt-1">
              Client-side tools for media buyers and creators. No login required.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-l border-white/[0.09]">
            {[
              {
                href: '/compare',
                title: 'Side-by-Side Compare',
                desc: 'Compare two accounts on engagement, ad load, and sponsor history.',
              },
              {
                href: '/tools/bio-grader',
                title: 'Bio Conversion Grader',
                desc: 'Score bio clarity and test sharper call-to-action lines.',
              },
              {
                href: '/tools/safe-zone',
                title: 'Reels Safe-Zone Overlay',
                desc: 'Check 9:16 Instagram UI crop boundaries before exporting creative.',
              },
              {
                href: '/tools/utm-stripper',
                title: 'Tracking Link Cleaner',
                desc: 'Strip ?igsh= and referral parameters from shared social URLs.',
              },
            ].map((tool) => (
              <a
                key={tool.href}
                href={tool.href}
                className="group p-5 bg-[#09090b] hover:bg-[#111114] border-r border-b border-white/[0.09] transition-colors"
              >
                <div className="font-bold text-zinc-100 text-sm mb-1.5 group-hover:text-rose-500 transition-colors">
                  {tool.title}
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">{tool.desc}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="pt-24 pb-20 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500 block mb-2">
              Plans &amp; Export Access
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-50 mb-2">
              Free public lookups. Paid exports when you need the full file.
            </h2>
            <p className="text-sm text-zinc-400">
              Switch or cancel anytime from your Stripe billing portal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border border-white/[0.12]">
            {/* Solo Marketer */}
            <div className="p-8 bg-[#111114] border-b md:border-b-0 md:border-r border-white/[0.12] flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-zinc-400">
                  Solo Marketer
                </span>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="font-mono text-4xl font-bold text-zinc-50">$19</span>
                  <span className="text-zinc-500 text-sm">/month</span>
                </div>
                <p className="text-xs text-zinc-400 mt-2 mb-6">
                  For independent creators, media buyers, and growth operators.
                </p>

                <ul className="space-y-3 text-sm text-zinc-300 mb-8">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Unlimited public @handle lookups</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Complete sponsorship &amp; conflict log</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>All outlier hook breakdowns &amp; remixes</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Raw CSV post and engagement exports</span>
                  </li>
                </ul>
              </div>

              <a
                href="https://buy.stripe.com/7sYcN52pz8MZc9u8K52VG01"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-100 font-bold text-center text-xs uppercase tracking-[0.06em] border border-white/[0.16] transition-colors"
              >
                Start Solo Pass
              </a>
            </div>

            {/* Agency Plan */}
            <div className="p-8 bg-[#09090b] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.08em] text-rose-500">
                    Agency &amp; Brand Team
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-zinc-300 border border-white/[0.18] px-2 py-0.5">
                    Recommended
                  </span>
                </div>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="font-mono text-4xl font-bold text-zinc-50">$49</span>
                  <span className="text-zinc-500 text-sm">/month</span>
                </div>
                <p className="text-xs text-zinc-400 mt-2 mb-6">
                  Built for talent teams and agencies pitching brand deals.
                </p>

                <ul className="space-y-3 text-sm text-zinc-300 mb-8">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-rose-500 shrink-0" />
                    <span>Everything included in Solo Marketer</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-rose-500 shrink-0" />
                    <span>White-label client audit PDF generator</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-rose-500 shrink-0" />
                    <span>On-demand live profile data refresh</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-rose-500 shrink-0" />
                    <span>Priority indexing queue</span>
                  </li>
                </ul>
              </div>

              <a
                href="https://buy.stripe.com/bJe00j5BL9R3ddyd0l2VG02"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold text-center text-xs uppercase tracking-[0.06em] transition-colors"
              >
                Start Agency Plan
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
