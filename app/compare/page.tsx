'use client';

import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Scale } from 'lucide-react';
import JsonLd from '@/components/JsonLd';

interface AuditSummary {
  username: string;
  display_name?: string;
  niche?: string;
  followers_count?: number;
  engagement_rate?: number;
  median_views_last_12?: number;
  est_sponsor_rate_low?: number;
  est_sponsor_rate_high?: number;
  ad_saturation_pct?: number;
  detected_sponsors?: { brand_or_code: string }[];
  funnel_stack?: { bio_platform?: string; uses_dm_automation?: boolean };
  ai_unavailable?: boolean;
}

export default function CompareCreatorsPage() {
  const [handleA, setHandleA] = useState('');
  const [handleB, setHandleB] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [profileA, setProfileA] = useState<AuditSummary | null>(null);
  const [profileB, setProfileB] = useState<AuditSummary | null>(null);

  async function runComparison(left: string, right: string) {
    const cleanA = left.trim().replace(/^@/, '').toLowerCase();
    const cleanB = right.trim().replace(/^@/, '').toLowerCase();
    if (!cleanA || !cleanB) return;

    setHandleA(cleanA);
    setHandleB(cleanB);
    setLoading(true);
    setError('');
    setProfileA(null);
    setProfileB(null);

    try {
      const [resA, resB] = await Promise.all([
        fetch('/api/audit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: cleanA }),
        }),
        fetch('/api/audit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: cleanB }),
        }),
      ]);

      const [dataA, dataB] = await Promise.all([resA.json(), resB.json()]);

      if (!resA.ok || !dataA.audit) {
        setError(dataA.error || `Could not pull public data for @${cleanA}.`);
        setLoading(false);
        return;
      }

      if (!resB.ok || !dataB.audit) {
        setError(dataB.error || `Could not pull public data for @${cleanB}.`);
        setLoading(false);
        return;
      }

      setProfileA(dataA.audit);
      setProfileB(dataB.audit);
    } catch {
      setError('Connection dropped while comparing accounts. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    runComparison(handleA, handleB);
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'ViewInstaAnon Instagram Comparison Tool',
          url: 'https://viewinstaanon.com/compare',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          description:
            'Free side-by-side comparison of two public Instagram accounts with a deep AI check: typical Reel views, view consistency, engagement, estimated sponsor rates, ad-load share, and bio-link setup. No Instagram login needed.',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
          isAccessibleForFree: true,
        }}
      />
      <div className="max-w-2xl mb-10">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-rose-500 block mb-2">
          Side-by-Side Check — Deep AI Analysis on Both Accounts
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-zinc-50 mb-3 leading-[1.06]">
          Compare Two Instagram Accounts
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
          Basic viewers only dump follower counts side by side. We run the same deep AI check on both accounts first — typical views across the last 12 posts, ad-load share, caption hook patterns, and bio-link setup — then put the results next to each other so the better bet is obvious.
        </p>
      </div>

      {/* Dual Handle Input Form */}
      <form onSubmit={handleSubmit} className="surface-card p-5 sm:p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
          <div className="md:col-span-4 flex items-center bg-[#09090b] border border-white/[0.12] px-3.5">
            <span className="font-mono text-zinc-500 text-sm select-none">@</span>
            <input
              type="text"
              required
              value={handleA}
              onChange={(e) => setHandleA(e.target.value)}
              placeholder="First handle (e.g. hubermanlab)"
              className="w-full pl-2 py-3 bg-transparent text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-1 flex justify-center">
            <span className="font-mono text-xs uppercase text-zinc-500 flex items-center gap-1">
              <Scale className="w-3.5 h-3.5 text-zinc-500" /> vs
            </span>
          </div>

          <div className="md:col-span-4 flex items-center bg-[#09090b] border border-white/[0.12] px-3.5">
            <span className="font-mono text-zinc-500 text-sm select-none">@</span>
            <input
              type="text"
              required
              value={handleB}
              onChange={(e) => setHandleB(e.target.value)}
              placeholder="Second handle (e.g. hormozi)"
              className="w-full pl-2 py-3 bg-transparent text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white font-bold text-xs uppercase tracking-[0.05em] transition-colors cursor-pointer"
            >
              {loading ? 'Checking...' : 'Compare'}
            </button>
          </div>
        </div>

        {/* Preset Matchups */}
        <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-white/[0.12] text-xs text-zinc-500">
          <span>Try a pair:</span>
          {[
            ['hubermanlab', 'peterattiamd'],
            ['hormozi', 'garyvee'],
            ['nike', 'adidas'],
          ].map(([a, b]) => (
            <button
              key={`${a}-${b}`}
              type="button"
              onClick={() => runComparison(a, b)}
              disabled={loading}
              className="font-mono text-[11px] px-2.5 py-1 bg-[#09090b] hover:bg-zinc-900 text-zinc-300 border border-white/[0.12] transition-colors cursor-pointer"
            >
              @{a} vs @{b}
            </button>
          ))}
        </div>
      </form>

      {error && (
        <div className="p-4 bg-rose-950/30 border border-rose-500/40 text-rose-200 text-xs sm:text-sm mb-8">
          {error}
        </div>
      )}

      {(profileA?.ai_unavailable || profileB?.ai_unavailable) && (
        <div className="p-4 bg-amber-950/30 border border-amber-500/40 text-amber-200 text-xs sm:text-sm mb-8">
          Core public metrics are shown, but one or both AI analyses are unavailable. AI-derived fields will be filled on a later retry.
        </div>
      )}

      {/* Side-by-Side Comparison Table */}
      {profileA && profileB && (
        <div className="surface-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.12] bg-[#09090b]">
                  <th className="p-4 font-mono text-[11px] uppercase tracking-[0.06em] text-zinc-500 w-1/3">
                    What We Checked
                  </th>
                  <th className="p-4 w-1/3 border-l border-white/[0.12]">
                    <a
                      href={`/audit/${profileA.username}`}
                      className="font-mono text-sm font-bold text-zinc-50 hover:text-rose-500 inline-flex items-center gap-1"
                    >
                      @{profileA.username} <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <span className="block text-xs font-normal text-zinc-500 truncate">
                      {profileA.niche || 'Creator'}
                    </span>
                  </th>
                  <th className="p-4 w-1/3 border-l border-white/[0.12]">
                    <a
                      href={`/audit/${profileB.username}`}
                      className="font-mono text-sm font-bold text-zinc-50 hover:text-rose-500 inline-flex items-center gap-1"
                    >
                      @{profileB.username} <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <span className="block text-xs font-normal text-zinc-500 truncate">
                      {profileB.niche || 'Creator'}
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.12] text-sm">
                <tr>
                  <td className="p-4 text-zinc-400">Followers</td>
                  <td className="p-4 border-l border-white/[0.12] font-mono font-bold text-zinc-100">
                    {Number(profileA.followers_count || 0).toLocaleString()}
                  </td>
                  <td className="p-4 border-l border-white/[0.12] font-mono font-bold text-zinc-100">
                    {Number(profileB.followers_count || 0).toLocaleString()}
                  </td>
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400">Engagement Rate</td>
                  <td className="p-4 border-l border-white/[0.12] font-mono font-bold text-emerald-400">
                    {profileA.engagement_rate ?? 0}%
                  </td>
                  <td className="p-4 border-l border-white/[0.12] font-mono font-bold text-emerald-400">
                    {profileB.engagement_rate ?? 0}%
                  </td>
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400">Typical Views (Last 12)</td>
                  <td className="p-4 border-l border-white/[0.12] font-mono text-zinc-100">
                    {Number(profileA.median_views_last_12 || 0) > 0
                      ? Number(profileA.median_views_last_12).toLocaleString()
                      : profileA.ai_unavailable ? 'Unavailable' : 'Photos only'}
                  </td>
                  <td className="p-4 border-l border-white/[0.12] font-mono text-zinc-100">
                    {Number(profileB.median_views_last_12 || 0) > 0
                      ? Number(profileB.median_views_last_12).toLocaleString()
                      : profileB.ai_unavailable ? 'Unavailable' : 'Photos only'}
                  </td>
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400">Rough Price Per Post</td>
                  <td className="p-4 border-l border-white/[0.12] font-mono text-emerald-300">
                    {profileA.ai_unavailable ? 'Unavailable' : `$${Number(profileA.est_sponsor_rate_low || 0).toLocaleString()}–$${Number(profileA.est_sponsor_rate_high || 0).toLocaleString()}`}
                  </td>
                  <td className="p-4 border-l border-white/[0.12] font-mono text-emerald-300">
                    {profileB.ai_unavailable ? 'Unavailable' : `$${Number(profileB.est_sponsor_rate_low || 0).toLocaleString()}–$${Number(profileB.est_sponsor_rate_high || 0).toLocaleString()}`}
                  </td>
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400">Ad Posts Share</td>
                  <td className="p-4 border-l border-white/[0.12] font-mono text-amber-400">
                    {profileA.ai_unavailable ? 'Unavailable' : `${profileA.ad_saturation_pct}%`}
                  </td>
                  <td className="p-4 border-l border-white/[0.12] font-mono text-amber-400">
                    {profileB.ai_unavailable ? 'Unavailable' : `${profileB.ad_saturation_pct}%`}
                  </td>
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400">Bio Link Type</td>
                  <td className="p-4 border-l border-white/[0.12] font-mono text-xs text-sky-400">
                    {profileA.funnel_stack?.bio_platform || 'Unavailable'}
                  </td>
                  <td className="p-4 border-l border-white/[0.12] font-mono text-xs text-sky-400">
                    {profileB.funnel_stack?.bio_platform || 'Unavailable'}
                  </td>
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400">Auto-DM Comment Triggers</td>
                  <td className="p-4 border-l border-white/[0.12] text-xs text-zinc-200">
                    {profileA.ai_unavailable ? 'Unavailable' : profileA.funnel_stack?.uses_dm_automation ? 'Yes' : 'None spotted'}
                  </td>
                  <td className="p-4 border-l border-white/[0.12] text-xs text-zinc-200">
                    {profileB.ai_unavailable ? 'Unavailable' : profileB.funnel_stack?.uses_dm_automation ? 'Yes' : 'None spotted'}
                  </td>
                </tr>
                <tr className="bg-[#09090b]">
                  <td className="p-4 font-mono text-[11px] uppercase text-zinc-500">Full Reports</td>
                  <td className="p-4 border-l border-white/[0.12]">
                    <a
                      href={`/audit/${profileA.username}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-500 hover:underline"
                    >
                      Open @{profileA.username} <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </td>
                  <td className="p-4 border-l border-white/[0.12]">
                    <a
                      href={`/audit/${profileB.username}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-500 hover:underline"
                    >
                      Open @{profileB.username} <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
