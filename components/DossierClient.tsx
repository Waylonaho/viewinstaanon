'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  Lock,
  Download,
  Share2,
  ExternalLink,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  Wand2,
  Copy,
  Check,
  CreditCard,
} from 'lucide-react';
import { getDynamicAffiliateRecommendation } from '@/lib/affiliates';
import { hasUsableAiAnalysis } from '@/lib/audit-state';

const STRIPE_PORTAL_URL = 'https://billing.stripe.com/p/login/28E14n6FFd3fgpK8K52VG00';

export default function DossierClient({ audit, relatedAudits }: { audit: any; relatedAudits: any[] }) {
  const [activeTab, setActiveTab] = useState<'sponsors' | 'outliers' | 'funnel' | 'posts'>('sponsors');
  const [isPro, setIsPro] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [agencyName, setAgencyName] = useState('');

  const [remixNiche, setRemixNiche] = useState<Record<number, string>>({});
  const [remixLoading, setRemixLoading] = useState<Record<number, boolean>>({});
  const [remixResults, setRemixResults] = useState<Record<number, any[]>>({});
  const [remixError, setRemixError] = useState<Record<number, string>>({});
  const [copiedRemixKey, setCopiedRemixKey] = useState<string | null>(null);

  useEffect(() => {
    // Pro state is only granted after the server verifies an active Stripe
    // subscription (/restore-pro). A URL parameter is never proof of payment.
    if (localStorage.getItem('via_pro_pass') === 'true') {
      setIsPro(true);
    }
  }, [audit.username]);

  const sponsors = Array.isArray(audit.detected_sponsors) ? audit.detected_sponsors : [];
  const outliers = Array.isArray(audit.outlier_posts) ? audit.outlier_posts : [];
  const posts = Array.isArray(audit.raw_posts) ? audit.raw_posts : [];
  const funnel = audit.funnel_stack || {};
  const aiUnavailable = Boolean(audit.ai_unavailable || !hasUsableAiAnalysis(audit));
  const dynamicPartner = getDynamicAffiliateRecommendation(audit);

  const valuation = useMemo(() => {
    const recentTwelve = posts.slice(0, 12);
    const videoViews = recentTwelve
      .map((p: any) => Number(p.views || 0))
      .filter((v: number) => v > 0)
      .sort((a: number, b: number) => a - b);

    let medianViews = Number(audit.median_views_last_12 || 0);
    if (medianViews === 0 && videoViews.length > 0) {
      const mid = Math.floor(videoViews.length / 2);
      medianViews =
        videoViews.length % 2 !== 0
          ? videoViews[mid]
          : Math.round((videoViews[mid - 1] + videoViews[mid]) / 2);
    }

    const followersCount = Number(audit.followers_count || 0);
    const engagementRate = Number(audit.engagement_rate || 0);
    const lowerNiche = (audit.niche || '').toLowerCase();

    let cpm = 22;
    if (
      lowerNiche.includes('finance') ||
      lowerNiche.includes('saas') ||
      lowerNiche.includes('investing') ||
      lowerNiche.includes('business') ||
      lowerNiche.includes('real estate')
    ) {
      cpm = 38;
    } else if (
      lowerNiche.includes('fitness') ||
      lowerNiche.includes('skincare') ||
      lowerNiche.includes('beauty') ||
      lowerNiche.includes('agency') ||
      lowerNiche.includes('marketing')
    ) {
      cpm = 28;
    }

    const erMultiplier = engagementRate >= 4 ? 1.3 : engagementRate >= 2 ? 1.1 : 0.9;
    const effectiveReach = medianViews > 0 ? medianViews : Math.round(followersCount * 0.14);
    const baseValue = Math.max(150, Math.round(((effectiveReach / 1000) * cpm * erMultiplier) / 50) * 50);

    return {
      medianViews,
      rateLow: audit.est_sponsor_rate_low || Math.round((baseValue * 0.8) / 25) * 25,
      rateHigh: audit.est_sponsor_rate_high || Math.round((baseValue * 1.25) / 25) * 25,
    };
  }, [audit, posts]);

  const velocityBars = useMemo(() => {
    const slice = posts.slice(0, 12).reverse();
    if (slice.length === 0) return [];
    const scores = slice.map((p: any) =>
      Number(p.views || 0) > 0
        ? Number(p.views || 0)
        : Number(p.likes || 0) + Number(p.comments || 0) * 4
    );
    const maxScore = Math.max(...scores, 1);
    const sorted = [...scores].sort((a, b) => a - b);
    const medianScore = sorted[Math.floor(sorted.length / 2)] || 1;

    return slice.map((p: any, idx: number) => {
      const raw = scores[idx];
      const pct = Math.max(12, Math.round((raw / maxScore) * 100));
      const isOutlier = raw >= medianScore * 2.2;
      return {
        shortcode: p.shortcode || `post-${idx}`,
        pct,
        isOutlier,
        label:
          Number(p.views || 0) > 0
            ? `${Number(p.views).toLocaleString()} views`
            : `${Number(p.likes || 0).toLocaleString()} likes`,
      };
    });
  }, [posts]);

  async function handleRemixHook(idx: number, item: any) {
    const targetNiche = (remixNiche[idx] || '').trim();
    if (!targetNiche) {
      setRemixError((prev) => ({ ...prev, [idx]: 'Type your topic or product first.' }));
      return;
    }

    setRemixLoading((prev) => ({ ...prev, [idx]: true }));
    setRemixError((prev) => ({ ...prev, [idx]: '' }));

    try {
      const res = await fetch('/api/hook-remix', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetNiche,
          hookPattern: item.hook_pattern,
          stealableTemplate: item.stealable_template,
          whyItWorked: item.why_it_worked,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setRemixError((prev) => ({ ...prev, [idx]: data.error || 'Could not write new hooks right now.' }));
      } else {
        setRemixResults((prev) => ({ ...prev, [idx]: data.variations || [] }));
      }
    } catch {
      setRemixError((prev) => ({ ...prev, [idx]: 'Connection dropped. Please try again.' }));
    } finally {
      setRemixLoading((prev) => ({ ...prev, [idx]: false }));
    }
  }

  async function handleForceRefresh() {
    if (!isPro) {
      document.getElementById('upgrade-banner')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setRefreshing(true);
    try {
      await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: audit.username, forceRefresh: true }),
      });
      window.location.reload();
    } catch {
      setRefreshing(false);
    }
  }

  function handleShare() {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  }

  function handleExportPDF() {
    if (!isPro) {
      document.getElementById('upgrade-banner')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    window.print();
  }

  function handleExportCSV() {
    if (!isPro) {
      document.getElementById('upgrade-banner')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const headers = ['Shortcode,Likes,Comments,Views,IsVideo,Caption'];
    const rows = posts.map((p: any) =>
      `"${p.shortcode}",${p.likes},${p.comments},${p.views},${p.is_video},"${(p.caption || '').replace(/"/g, '""')}"`
    );
    const blob = new Blob([headers.concat(rows).join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${audit.username}-report.csv`;
    a.click();
  }

  const adSaturation = Math.min(100, Math.max(0, Number(audit.ad_saturation_pct || 0)));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-zinc-500 mb-5 print:hidden">
        <a href="/" className="hover:text-zinc-200 transition-colors">Home</a>
        <span>/</span>
        <a href="/audit" className="hover:text-zinc-200 transition-colors">Reports</a>
        <span>/</span>
        <span className="text-zinc-300">@{audit.username}</span>
      </nav>

      {/* Print Header */}
      {agencyName && (
        <div className="hidden print:flex justify-between items-center border-b border-zinc-300 pb-4 mb-6 text-zinc-900">
          <span className="font-bold text-lg">{agencyName} — Instagram Account Report</span>
          <span className="font-mono text-xs">Account: @{audit.username}</span>
        </div>
      )}

      {aiUnavailable && (
        <div className="p-4 bg-amber-950/30 border border-amber-500/40 text-amber-200 text-xs sm:text-sm mb-6 flex items-start gap-2.5 print:hidden">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            {audit.ai_message ||
              'Our AI analysis engine is temporarily at capacity right now. Your core public metrics are still shown below—please try again in a few minutes.'}
          </span>
        </div>
      )}

      {/* Top Account Card */}
      <div className="surface-card p-6 sm:p-8 mb-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <h1 className="font-mono text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-zinc-50 print-dark-text">
                @{audit.username}
              </h1>
              <span className="font-mono text-[11px] uppercase px-2 py-0.5 bg-[#09090b] text-zinc-300 border border-white/[0.12]">
                {audit.niche || 'Creator'}
              </span>
              {isPro && (
                <>
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    PRO
                  </span>
                  <a
                    href={STRIPE_PORTAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-0.5 bg-[#09090b] hover:bg-zinc-900 text-zinc-300 border border-white/[0.12] transition-colors print:hidden"
                  >
                    <CreditCard className="w-3 h-3 text-zinc-400" />
                    Billing
                  </a>
                </>
              )}
            </div>

            <p className="text-sm font-medium text-zinc-300 mb-2 print-dark-text">{audit.display_name}</p>
            {audit.bio && (
              <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl whitespace-pre-line leading-relaxed mb-3 print-muted-text">
                {audit.bio}
              </p>
            )}
            {audit.bio_url && (
              <a
                href={audit.bio_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-400 hover:underline"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                {audit.bio_url}
              </a>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2 print:hidden shrink-0">
            <button
              onClick={handleShare}
              className="px-3.5 py-2 bg-[#09090b] hover:bg-zinc-900 text-xs font-bold text-zinc-200 flex items-center gap-1.5 border border-white/[0.12] transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 text-zinc-400" />
              {copiedLink ? 'Copied' : 'Copy Link'}
            </button>

            <button
              onClick={handleExportCSV}
              className="px-3.5 py-2 bg-[#09090b] hover:bg-zinc-900 text-xs font-bold text-zinc-200 flex items-center gap-1.5 border border-white/[0.12] transition-colors cursor-pointer"
            >
              {!isPro && <Lock className="w-3 h-3 text-rose-500" />}
              <Download className="w-3.5 h-3.5 text-zinc-400" />
              CSV
            </button>

            <button
              onClick={handleExportPDF}
              className="px-3.5 py-2 bg-rose-600 hover:bg-rose-500 text-xs font-bold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {!isPro && <Lock className="w-3 h-3" />}
              <span>Save PDF</span>
            </button>

            <button
              onClick={handleForceRefresh}
              disabled={refreshing}
              title="Refresh data"
              className="p-2 bg-[#09090b] hover:bg-zinc-900 text-zinc-300 border border-white/[0.12] transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin text-rose-500' : ''}`} />
            </button>
          </div>
        </div>

        {/* 6 Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-8 pt-6 border-t border-white/[0.12]">
          <div>
            <span className="font-mono text-[10px] uppercase text-zinc-500 block">Followers</span>
            <span className="font-mono text-lg sm:text-xl font-bold text-zinc-50 print-dark-text">
              {Number(audit.followers_count || 0).toLocaleString()}
            </span>
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase text-zinc-500 block">Engagement</span>
            <span className="font-mono text-lg sm:text-xl font-bold text-emerald-400">
              {audit.engagement_rate}%
            </span>
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase text-zinc-500 block">Typical Views (12)</span>
            <span className="font-mono text-lg sm:text-xl font-bold text-zinc-50 print-dark-text">
              {valuation.medianViews > 0 ? valuation.medianViews.toLocaleString() : 'Photos only'}
            </span>
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase text-zinc-500 block">Rough Post Price</span>
            <span className="font-mono text-base sm:text-lg font-bold text-emerald-300">
              ${valuation.rateLow.toLocaleString()}–${valuation.rateHigh.toLocaleString()}
            </span>
          </div>
          <div>
            <div className="flex items-center justify-between font-mono text-[10px] uppercase text-zinc-500 mb-1">
              <span>Ad Posts</span>
              <span className="text-amber-400 font-bold">{adSaturation}%</span>
            </div>
            <div className="w-full h-2 bg-[#09090b] border border-white/[0.12] overflow-hidden mt-2">
              <div
                style={{ width: `${adSaturation}%` }}
                className={`h-full ${
                  adSaturation >= 35 ? 'bg-rose-500' : adSaturation >= 18 ? 'bg-amber-400' : 'bg-emerald-400'
                }`}
              />
            </div>
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase text-zinc-500 block">Bio Link Type</span>
            <span className="font-mono text-xs sm:text-sm font-bold text-sky-400 truncate block mt-1">
              {funnel.bio_platform || 'Unavailable'}
            </span>
          </div>
        </div>

        {/* 12-Post Reach Strip */}
        {velocityBars.length > 0 && (
          <div className="mt-6 pt-5 border-t border-white/[0.12] print:hidden">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.06em] text-zinc-500 mb-2.5">
              <span>Last 12 Posts (Green = way above average)</span>
              <span>{velocityBars.length} Posts</span>
            </div>
            <div className="h-14 flex items-end gap-1.5 bg-[#09090b] border border-white/[0.12] p-2.5">
              {velocityBars.map((bar) => (
                <div
                  key={bar.shortcode}
                  title={bar.label}
                  style={{ height: `${bar.pct}%` }}
                  className={`flex-1 transition-colors ${
                    bar.isOutlier
                      ? 'bg-emerald-500 hover:bg-emerald-400'
                      : 'bg-zinc-700 hover:bg-zinc-600'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Agency Name Input for PDFs */}
      {isPro && (
        <div className="surface-card p-3.5 mb-6 flex flex-col sm:flex-row items-center justify-between gap-3 print:hidden">
          <span className="text-xs text-zinc-300 font-medium">
            Want your agency name on top of the PDF? Type it here first:
          </span>
          <input
            type="text"
            placeholder="e.g., Northstar Media"
            value={agencyName}
            onChange={(e) => setAgencyName(e.target.value)}
            className="w-full sm:w-64 px-3 py-1.5 bg-[#09090b] border border-white/[0.12] text-xs text-zinc-100 focus:outline-none focus:border-rose-500"
          />
        </div>
      )}

      {/* Tabs */}
      <div className="flex overflow-x-auto border-b border-white/[0.12] mb-6 print:hidden">
        {(
          [
            { id: 'sponsors', label: `Past Sponsors (${sponsors.length})` },
            { id: 'outliers', label: `Best Hooks (${outliers.length})` },
            { id: 'funnel', label: 'Bio Link & DMs' },
            { id: 'posts', label: `Recent Posts (${posts.length})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 font-mono text-[11px] uppercase tracking-[0.05em] whitespace-nowrap border-r border-white/[0.12] transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-zinc-100 text-zinc-950 font-bold'
                : 'bg-[#09090b] text-zinc-400 hover:text-zinc-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: SPONSORS */}
      {activeTab === 'sponsors' && (
        <div className="surface-card p-6">
          <h2 className="text-base font-bold text-zinc-100 mb-1">
            Past brand deals &amp; promo codes
          </h2>
          <p className="text-xs text-zinc-400 mb-6">
            Pulled from recent captions, #ad tags, and bio links.
          </p>

          {sponsors.length === 0 ? (
            <div className="p-6 bg-[#09090b] border border-white/[0.12] text-center text-xs sm:text-sm text-zinc-400">
              No #ad tags or discount codes showed up in recent posts. Looks like they mostly share their own stuff or regular posts.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sponsors.map((sp: any, idx: number) => {
                const locked = !isPro && idx >= 2;
                return (
                  <div
                    key={idx}
                    className={`p-4 bg-[#09090b] border border-white/[0.12] relative ${
                      locked ? 'select-none overflow-hidden' : ''
                    }`}
                  >
                    <div className={locked ? 'opacity-35 select-none' : ''}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-zinc-100 text-sm">{sp.brand_or_code}</span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.06em] px-2 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/30">
                          {sp.type}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">&ldquo;{sp.evidence}&rdquo;</p>
                    </div>

                    {locked && (
                      <div className="absolute inset-0 flex items-center justify-center bg-[#0d0d10]">
                        <span className="font-mono text-xs font-bold text-zinc-200 flex items-center gap-1.5">
                          <Lock className="w-3.5 h-3.5 text-rose-500" /> Pro Plan Needed
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: OUTLIER HOOKS */}
      {activeTab === 'outliers' && (
        <div className="space-y-4">
          {outliers.map((item: any, idx: number) => {
            const locked = !isPro && idx >= 1;
            const variations = remixResults[idx] || [];
            return (
              <div key={idx} className="surface-card p-6 relative overflow-hidden">
                <div className={locked ? 'opacity-25 select-none' : ''}>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      {item.multiplier}x their usual views
                    </span>
                    <span className="font-mono text-xs text-zinc-400">
                      {Number(item.likes || 0).toLocaleString()} likes • {Number(item.comments || 0).toLocaleString()} comments
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-zinc-100 mb-2">
                    Hook type: <span className="text-rose-500">{item.hook_pattern}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-4">{item.why_it_worked}</p>

                  <div className="p-4 bg-[#09090b] border border-white/[0.12] mb-4">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-zinc-500 block mb-1.5">
                      Template You Can Copy
                    </span>
                    <p className="text-sm font-mono text-emerald-300">{item.stealable_template}</p>
                  </div>

                  {!locked && (
                    <div className="p-4 bg-[#09090b] border border-white/[0.12] space-y-3 print:hidden">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-zinc-100 flex items-center gap-1.5">
                          <Wand2 className="w-3.5 h-3.5 text-rose-500" />
                          Rewrite this hook for your own topic
                        </span>
                        <span className="font-mono text-[10px] text-zinc-500">3 ideas</span>
                      </div>

                      <div className="flex flex-col sm:flex-row border border-white/[0.12] bg-[#0d0d10]">
                        <input
                          type="text"
                          value={remixNiche[idx] || ''}
                          onChange={(e) =>
                            setRemixNiche((prev) => ({ ...prev, [idx]: e.target.value }))
                          }
                          placeholder="What are you posting about? (e.g., skincare, lawn care, coaching)"
                          className="flex-1 px-3.5 py-2 bg-transparent text-xs text-zinc-100 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemixHook(idx, item)}
                          disabled={Boolean(remixLoading[idx])}
                          className="px-4 py-2 bg-rose-600 hover:bg-rose-500 disabled:opacity-60 text-white font-bold text-[11px] uppercase tracking-[0.05em] whitespace-nowrap transition-colors cursor-pointer"
                        >
                          {remixLoading[idx] ? 'Writing...' : 'Write 3 Hooks'}
                        </button>
                      </div>

                      {remixError[idx] && (
                        <p className="text-xs text-rose-400">{remixError[idx]}</p>
                      )}

                      {variations.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                          {variations.map((v: any, vIdx: number) => {
                            const copyId = `${idx}-${vIdx}`;
                            const fullText = `Hook: ${v.spoken_hook}\nOn-Screen Text: ${v.on_screen_text}\nCTA: ${v.cta_line}`;
                            return (
                              <div
                                key={vIdx}
                                className="p-3.5 bg-[#0d0d10] border border-white/[0.12] flex flex-col justify-between space-y-2.5"
                              >
                                <div className="space-y-1.5">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.05em] text-emerald-400">
                                      {v.angle}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        navigator.clipboard.writeText(fullText);
                                        setCopiedRemixKey(copyId);
                                        setTimeout(() => setCopiedRemixKey(null), 2000);
                                      }}
                                      className="text-[11px] text-zinc-400 hover:text-zinc-100 inline-flex items-center gap-1 cursor-pointer"
                                    >
                                      {copiedRemixKey === copyId ? (
                                        <Check className="w-3 h-3 text-emerald-400" />
                                      ) : (
                                        <Copy className="w-3 h-3" />
                                      )}
                                      {copiedRemixKey === copyId ? 'Copied' : 'Copy'}
                                    </button>
                                  </div>
                                  <p className="text-xs font-bold text-zinc-100">&ldquo;{v.spoken_hook}&rdquo;</p>
                                  <p className="text-[11px] text-sky-300">
                                    On-screen: <span className="font-mono">{v.on_screen_text}</span>
                                  </p>
                                </div>
                                <p className="text-[11px] text-zinc-400 border-t border-white/[0.12] pt-2">
                                  CTA: {v.cta_line}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {locked && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0d0d10] p-6 text-center">
                    <Lock className="w-5 h-5 text-rose-500 mb-2" />
                    <p className="text-sm font-bold text-zinc-100 mb-1">
                      See every top hook breakdown
                    </p>
                    <p className="text-xs text-zinc-400 mb-4 max-w-md">
                      The Solo Plan shows all top-performing hooks, CSV downloads, and PDF reports.
                    </p>
                    <a
                      href="/#pricing"
                      className="px-5 py-2.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold uppercase tracking-[0.05em] transition-colors"
                    >
                      See Plans
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: BIO LINK & DMS */}
      {activeTab === 'funnel' && (
        <div className="surface-card p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 bg-[#09090b] border border-white/[0.12]">
              <span className="font-mono text-[10px] uppercase text-zinc-500 block mb-1">Where the bio link goes</span>
              <span className="text-lg font-bold text-zinc-100">{funnel.bio_platform || 'Unavailable until AI analysis completes'}</span>
              <p className="text-xs text-zinc-400 mt-2">Main offer: {funnel.primary_offer || 'Unavailable'}</p>
            </div>

            <div className="p-5 bg-[#09090b] border border-white/[0.12]">
              <span className="font-mono text-[10px] uppercase text-zinc-500 block mb-1">Auto-DM comment triggers</span>
              {aiUnavailable && !('uses_dm_automation' in funnel) ? (
                <div className="flex items-center gap-2 text-zinc-400 font-bold text-sm mt-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span>Unavailable until AI analysis completes</span>
                </div>
              ) : funnel.uses_dm_automation ? (
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm mt-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Yes — they ask people to comment a word</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-zinc-400 font-bold text-sm mt-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span>None spotted in recent posts</span>
                </div>
              )}

              {Array.isArray(funnel.dm_keywords) && funnel.dm_keywords.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {funnel.dm_keywords.map((kw: string, i: number) => (
                    <span
                      key={i}
                      className="font-mono text-xs px-2.5 py-1 bg-rose-500/10 text-rose-300 border border-rose-500/30"
                    >
                      &ldquo;{kw}&rdquo;
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: RECENT POSTS */}
      {activeTab === 'posts' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {posts.slice(0, isPro ? 24 : 6).map((post: any, i: number) => (
            <div key={i} className="surface-card p-4 flex flex-col justify-between">
              <p className="text-xs text-zinc-300 leading-relaxed line-clamp-3 mb-4">
                {post.caption || '(No caption)'}
              </p>
              <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400 pt-3 border-t border-white/[0.12]">
                <span>
                  {Number(post.likes || 0).toLocaleString()} likes • {Number(post.comments || 0).toLocaleString()} comments
                </span>
                {post.shortcode && (
                  <a
                    href={`https://instagram.com/p/${post.shortcode}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-rose-500 hover:underline inline-flex items-center gap-1"
                  >
                    Open Post <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Recommended Partner Card */}
      <div className="mt-8 p-5 sm:p-6 surface-card border-sky-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 print:hidden">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] px-2 py-0.5 bg-sky-500/10 text-sky-400 border border-sky-500/30">
              {dynamicPartner.badge}
            </span>
            <span className="text-[11px] text-zinc-500">Suggested Tool</span>
          </div>
          <h3 className="text-sm sm:text-base font-bold text-zinc-100">{dynamicPartner.headline}</h3>
          <p className="text-xs text-zinc-400 max-w-2xl leading-relaxed">{dynamicPartner.description}</p>
        </div>
        <a
          href={dynamicPartner.url}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="px-4 py-2.5 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold whitespace-nowrap inline-flex items-center gap-1.5 transition-colors shrink-0"
        >
          {dynamicPartner.ctaText}
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Upgrade Banner */}
      {!isPro && (
        <div
          id="upgrade-banner"
          className="mt-6 surface-card border-rose-500/40 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 print:hidden"
        >
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-zinc-50 mb-1">
              Want the full list and downloads?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl">
              Upgrade to see every past sponsor, every top hook, raw CSV spreadsheets, and clean PDFs you can send to clients.
            </p>
          </div>
          <a
            href="/#pricing"
            className="px-5 py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-[0.05em] whitespace-nowrap transition-colors shrink-0"
          >
            Get Solo Plan ($19/mo)
          </a>
        </div>
      )}

      {/* Related Accounts */}
      {relatedAudits.length > 0 && (
        <section className="mt-16 pt-8 border-t border-white/[0.12] print:hidden">
          <h2 className="text-sm font-bold text-zinc-100 mb-4">
            More accounts in {audit.niche || 'this category'}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {relatedAudits.map((rel: any) => (
              <a
                key={rel.username}
                href={`/audit/${rel.username}`}
                className="p-3 surface-card surface-card-hover text-left"
              >
                <span className="font-mono text-xs font-bold text-zinc-100 block truncate">@{rel.username}</span>
                <span className="font-mono text-[11px] text-emerald-400 block mt-0.5">{rel.engagement_rate}% ER</span>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
