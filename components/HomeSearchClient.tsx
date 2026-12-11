'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  CheckCircle2,
} from 'lucide-react';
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

  // Sample preview state
  const [sampleIdx, setSampleIdx] = useState(0);
  const [previewTab, setPreviewTab] = useState<'sponsors' | 'outliers' | 'funnel'>('sponsors');

  // Rate-limit graceful fallback & lead capture state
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-20 sm:pt-20">
      {/* Asymmetric Split-Screen Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Positioning & Search */}
        <div className="lg:col-span-6 space-y-6 pt-2">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Public Instagram Account Research</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] text-zinc-50 leading-[1.08]">
            Know what a creator actually earns and converts before you book.
          </h1>

          <p className="text-zinc-400 text-base sm:text-[17px] leading-relaxed max-w-xl">
            Inspect historical brand sponsorships, calculate estimated post rates from last-12 median Reel views, and map link-in-bio funnels—without connecting an Instagram account.
          </p>

          {/* Search Bar */}
          <form
            onSubmit={handleAudit}
            className="surface-card p-2 rounded-2xl flex flex-col sm:flex-row gap-2 shadow-2xl"
          >
            <div className="relative flex-1 flex items-center">
              <span className="pl-3.5 font-mono text-zinc-500 text-base select-none">@</span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter public handle (e.g. hubermanlab)"
                required
                className="w-full pl-2 pr-3 py-3 bg-transparent text-zinc-100 placeholder-zinc-500 focus:outline-none text-sm font-medium"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white font-semibold px-5 py-3 rounded-xl transition flex items-center justify-center gap-2 text-sm shrink-0 cursor-pointer"
            >
              {loading ? (
                <span>Analyzing Feed...</span>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Inspect Account</span>
                </>
              )}
            </button>
          </form>

          {/* Quick-Try Sample Chips */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            <span>Try sample:</span>
            {['hubermanlab', 'hormozi', 'cbum'].map((handle) => (
              <button
                key={handle}
                type="button"
                onClick={() => runAuditLookup(handle)}
                disabled={loading}
                className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/[0.03] hover:bg-white/[0.07] text-zinc-300 border border-white/[0.07] transition cursor-pointer"
              >
                @{handle}
              </button>
            ))}
            <span className="hidden sm:inline text-zinc-700">|</span>
            <a href="/compare" className="text-zinc-300 hover:text-white underline underline-offset-4">
              Compare two handles
            </a>
          </div>

          {/* Standard Error Banner */}
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-500/30 text-rose-200 text-xs sm:text-sm">
              {error}
            </div>
          )}

          {/* Graceful Rate-Limit Fallback & Lead Capture Card */}
          {rateLimitData && (
            <div className="surface-card rounded-2xl p-5 border-amber-500/30 space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h2 className="text-sm font-bold text-zinc-100">
                    @{rateLimitData.username} is queued for live indexing
                  </h2>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Instagram temporarily throttled real-time collection for this handle. While our worker completes the pull, compare against current cross-niche baselines:
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-[#09090b] border border-white/[0.06]">
                  <span className="text-[11px] text-zinc-500 block">Index Avg. Engagement</span>
                  <span className="font-mono text-base font-bold text-emerald-400">
                    {rateLimitData.avg_engagement_rate}%
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#09090b] border border-white/[0.06]">
                  <span className="text-[11px] text-zinc-500 block">Index Avg. Ad Saturation</span>
                  <span className="font-mono text-base font-bold text-zinc-100">
                    {rateLimitData.avg_ad_saturation_pct}%
                  </span>
                </div>
              </div>

              {notifySentMessage ? (
                <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{notifySentMessage}</span>
                </div>
              ) : (
                <form onSubmit={handleQueueNotify} className="space-y-2">
                  <label className="text-[11px] font-medium text-zinc-300 block">
                    Send me the completed @{rateLimitData.username} dossier by email:
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="email"
                      required
                      value={notifyEmail}
                      onChange={(e) => setNotifyEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="flex-1 px-3 py-2 rounded-xl bg-[#09090b] border border-white/[0.1] text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-rose-500"
                    />
                    <button
                      type="submit"
                      disabled={notifySending}
                      className="px-4 py-2 rounded-xl bg-zinc-100 hover:bg-white disabled:opacity-50 text-zinc-950 font-semibold text-xs whitespace-nowrap transition cursor-pointer"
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

        {/* Right Column: Interactive Live Dossier Preview */}
        <div className="lg:col-span-6">
          <div className="surface-card rounded-2xl p-5 sm:p-6 shadow-2xl">
            {/* Preview Switcher Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-white/[0.07]">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Interactive Report Preview
              </span>
              <div className="flex gap-1 bg-[#09090b] p-1 rounded-lg border border-white/[0.06]">
                {SAMPLE_PROFILES.map((s, idx) => (
                  <button
                    key={s.handle}
                    type="button"
                    onClick={() => setSampleIdx(idx)}
                    className={`font-mono text-[11px] px-2.5 py-1 rounded-md transition cursor-pointer ${
                      sampleIdx === idx
                        ? 'bg-zinc-800 text-zinc-100 font-semibold'
                        : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    @{s.handle}
                  </button>
                ))}
              </div>
            </div>

            {/* Sample Account Identity */}
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-base font-bold text-zinc-50">
                    @{activeSample.handle}
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-white/[0.04] text-zinc-400 border border-white/[0.07]">
                    {activeSample.niche}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mt-0.5">{activeSample.name}</p>
              </div>
              <button
                type="button"
                onClick={() => runAuditLookup(activeSample.handle)}
                className="text-xs font-medium text-rose-400 hover:text-rose-300 inline-flex items-center gap-1 shrink-0 cursor-pointer"
              >
                Open Full Report <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* 4 Key Telemetry Cells */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
              <div className="p-3 rounded-xl bg-[#09090b] border border-white/[0.06]">
                <span className="text-[11px] text-zinc-500 block">Followers</span>
                <span className="font-mono text-sm font-bold text-zinc-100">{activeSample.followers}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#09090b] border border-white/[0.06]">
                <span className="text-[11px] text-zinc-500 block">Engagement</span>
                <span className="font-mono text-sm font-bold text-emerald-400">{activeSample.er}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#09090b] border border-white/[0.06]">
                <span className="text-[11px] text-zinc-500 block">Median Views</span>
                <span className="font-mono text-sm font-bold text-zinc-100">{activeSample.medianViews}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#09090b] border border-white/[0.06]">
                <span className="text-[11px] text-zinc-500 block">Est. Post Value</span>
                <span className="font-mono text-xs font-bold text-emerald-300">{activeSample.rateRange}</span>
              </div>
            </div>

            {/* 12-Post Reach Velocity Micro-Chart */}
            <div className="p-3.5 rounded-xl bg-[#09090b] border border-white/[0.06] mb-4">
              <div className="flex items-center justify-between text-[11px] text-zinc-500 mb-2.5">
                <span>Last-12 Post Reach Velocity</span>
                <span className="font-mono text-zinc-400">Ad Load: {activeSample.adLoad}</span>
              </div>
              <div className="h-12 flex items-end gap-1.5">
                {activeSample.bars.map((val, i) => (
                  <div
                    key={i}
                    style={{ height: `${val}%` }}
                    className={`flex-1 rounded-sm transition-all duration-300 ${
                      val >= 85 ? 'bg-emerald-400' : 'bg-zinc-700/80'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Interactive Preview Sub-Tabs */}
            <div className="flex gap-1.5 mb-3">
              {(
                [
                  { id: 'sponsors', label: 'Sponsors' },
                  { id: 'outliers', label: 'Outlier Hook' },
                  { id: 'funnel', label: 'Funnel Stack' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setPreviewTab(t.id)}
                  className={`text-[11px] font-medium px-2.5 py-1 rounded-md transition cursor-pointer ${
                    previewTab === t.id
                      ? 'bg-white/[0.08] text-zinc-100'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-3.5 rounded-xl bg-[#09090b] border border-white/[0.06] text-xs min-h-[68px] flex items-center">
              {previewTab === 'sponsors' && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-zinc-500">Detected partners:</span>
                  {activeSample.sponsors.map((sp) => (
                    <span
                      key={sp}
                      className="font-mono text-[11px] px-2 py-0.5 rounded bg-white/[0.04] text-zinc-200 border border-white/[0.07]"
                    >
                      {sp}
                    </span>
                  ))}
                </div>
              )}

              {previewTab === 'outliers' && (
                <div className="space-y-1">
                  <span className="font-mono text-[11px] text-emerald-400 font-semibold">
                    {activeSample.outlierMult} baseline engagement
                  </span>
                  <p className="text-zinc-300">{activeSample.outlierHook}</p>
                </div>
              )}

              {previewTab === 'funnel' && (
                <div className="text-zinc-300">
                  <span className="text-zinc-500 mr-2">Active conversion route:</span>
                  <span className="font-mono text-[11px] text-sky-400">{activeSample.funnel}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Recently Indexed Public Reports */}
      {featuredAudits.length > 0 && (
        <section className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-zinc-100">
                Recently Indexed Creator Reports
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Public account snapshots refreshed across sponsor disclosures, engagement velocity, and bio routing.
              </p>
            </div>
            <a
              href="/compare"
              className="text-xs font-medium text-zinc-300 hover:text-white inline-flex items-center gap-1"
            >
              Compare two accounts <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredAudits.map((item) => (
              <a
                key={item.username}
                href={`/audit/${item.username}`}
                className="group surface-card surface-card-hover p-5 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono font-bold text-zinc-100 text-sm group-hover:text-rose-400 transition">
                      @{item.username}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-white/[0.04] text-zinc-400 border border-white/[0.06] truncate max-w-[140px]">
                      {item.niche || 'Creator'}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 truncate mb-4">{item.display_name}</p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-xs">
                  <span className="text-zinc-400">
                    Audience{' '}
                    <strong className="font-mono text-zinc-200">
                      {Number(item.followers_count || 0).toLocaleString()}
                    </strong>
                  </span>
                  <span className="font-mono text-emerald-400 font-semibold">
                    {item.engagement_rate || 0}% ER
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Methodology & Research Pillars */}
      <section className="mt-24">
        <div className="max-w-2xl mb-8">
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 block mb-2">
            How the Data Works
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-zinc-50">
            Three signals that separate real media value from vanity follower counts.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="surface-card p-6 rounded-2xl">
            <SponsorshipDiagram />
            <h3 className="text-base font-bold text-zinc-100 mb-2">
              Paid Saturation &amp; Brand Conflict Log
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              We scan recent captions, #ad disclosures, and recurring promo codes to measure what share of a creator’s feed is commercial inventory—and flag competitor deals before you sign.
            </p>
          </div>

          <div className="surface-card p-6 rounded-2xl">
            <OutlierCurveDiagram />
            <h3 className="text-base font-bold text-zinc-100 mb-2">
              Median Reach &amp; Outlier Hook Isolation
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              One viral Reel can skew an average by 10x. We price sponsorships off last-12 median views and isolate the exact opening hooks driving 3x+ spikes above baseline.
            </p>
          </div>

          <div className="surface-card p-6 rounded-2xl">
            <FunnelTopologyDiagram />
            <h3 className="text-base font-bold text-zinc-100 mb-2">
              Bio Infrastructure &amp; DM Trigger Mapping
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              See whether an account routes traffic through Stan Store, Shopify, Kajabi, or comment-to-DM keyword automations—and inspect the exact trigger words converting viewers.
            </p>
          </div>
        </div>
      </section>

      {/* Browser Utilities Strip */}
      <section className="mt-20 surface-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h2 className="text-lg font-bold tracking-[-0.02em] text-zinc-100">
              Free Browser Utilities for Social Teams
            </h2>
            <p className="text-xs text-zinc-400">
              Client-side workflow tools for media buyers and creators. No account required.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <a
            href="/compare"
            className="group bg-[#09090b] border border-white/[0.07] hover:border-white/[0.16] p-4 rounded-xl transition"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-semibold text-zinc-100 text-sm">Side-by-Side Compare</span>
              <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-200 transition" />
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Benchmark two creators head-to-head on engagement, ad load, and sponsor history.
            </p>
          </a>

          <a
            href="/tools/bio-grader"
            className="group bg-[#09090b] border border-white/[0.07] hover:border-white/[0.16] p-4 rounded-xl transition"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-semibold text-zinc-100 text-sm">Bio Conversion Grader</span>
              <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-200 transition" />
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Audit bio positioning clarity and test higher-converting call-to-action lines.
            </p>
          </a>

          <a
            href="/tools/safe-zone"
            className="group bg-[#09090b] border border-white/[0.07] hover:border-white/[0.16] p-4 rounded-xl transition"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-semibold text-zinc-100 text-sm">Reels Safe-Zone Overlay</span>
              <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-200 transition" />
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Preview exact 9:16 Instagram UI crop boundaries before exporting paid creative.
            </p>
          </a>

          <a
            href="/tools/utm-stripper"
            className="group bg-[#09090b] border border-white/[0.07] hover:border-white/[0.16] p-4 rounded-xl transition"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-semibold text-zinc-100 text-sm">Tracking Link Cleaner</span>
              <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-200 transition" />
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Remove ?igsh= and referral parameters from shared Instagram and TikTok URLs.
            </p>
          </a>
        </div>
      </section>

      {/* Transparent Pricing Section */}
      <section id="pricing" className="mt-24 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 block mb-2">
            Plans &amp; Export Access
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-zinc-50 mb-3">
            Start with free lookups. Upgrade for full history and client exports.
          </h2>
          <p className="text-sm text-zinc-400">
            Cancel or switch tiers anytime through your Stripe billing portal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Solo Marketer Plan */}
          <div className="surface-card rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Solo Marketer
              </span>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="font-mono text-4xl font-extrabold text-zinc-50">$19</span>
                <span className="text-zinc-400 text-sm">/month</span>
              </div>
              <p className="text-xs text-zinc-400 mt-2 mb-6">
                For independent creators, media buyers, and growth operators.
              </p>

              <ul className="space-y-3 text-sm text-zinc-300 mb-8">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Unlimited public @handle lookups</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Complete sponsorship &amp; brand conflict log</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>All outlier hook breakdowns &amp; niche remixes</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Raw CSV post and engagement exports</span>
                </li>
              </ul>
            </div>

            <a
              href="https://buy.stripe.com/7sYcN52pz8MZc9u8K52VG01"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] text-zinc-100 font-semibold text-center text-sm transition border border-white/[0.1]"
            >
              Start Solo Pass
            </a>
          </div>

          {/* Agency Plan */}
          <div className="surface-card border-rose-500/40 rounded-2xl p-8 flex flex-col justify-between relative">
            <span className="absolute -top-3 right-6 bg-rose-600 text-white font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
              Agency Tier
            </span>
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-rose-400">
                Agency &amp; Brand Team
              </span>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="font-mono text-4xl font-extrabold text-zinc-50">$49</span>
                <span className="text-zinc-400 text-sm">/month</span>
              </div>
              <p className="text-xs text-zinc-400 mt-2 mb-6">
                Built for talent teams and agencies pitching brand campaigns.
              </p>

              <ul className="space-y-3 text-sm text-zinc-300 mb-8">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Everything included in Solo Marketer</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>White-label client audit PDF generator</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>On-demand live profile data refresh</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Priority indexing queue</span>
                </li>
              </ul>
            </div>

            <a
              href="https://buy.stripe.com/bJe00j5BL9R3ddyd0l2VG02"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-center text-sm transition"
            >
              Start Agency Plan
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
