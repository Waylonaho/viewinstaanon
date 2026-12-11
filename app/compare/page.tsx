'use client';

import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Scale } from 'lucide-react';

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
        setError(dataA.error || `Could not retrieve public profile data for @${cleanA}.`);
        setLoading(false);
        return;
      }

      if (!resB.ok || !dataB.audit) {
        setError(dataB.error || `Could not retrieve public profile data for @${cleanB}.`);
        setLoading(false);
        return;
      }

      setProfileA(dataA.audit);
      setProfileB(dataB.audit);
    } catch {
      setError('Connection interrupted while comparing accounts. Please try again.');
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
      <div className="max-w-2xl mb-10">
        <span className="font-mono text-[11px] uppercase tracking-wider text-rose-400 block mb-2">
          Side-by-Side Account Benchmark
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] text-zinc-50 mb-3 leading-[1.08]">
          Compare Two Instagram Accounts
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
          Evaluate two creators or competing brand accounts head-to-head across engagement rate, last-12 median Reel views, estimated post pricing, and sponsorship load.
        </p>
      </div>

      {/* Dual Handle Input Form */}
      <form onSubmit={handleSubmit} className="surface-card rounded-2xl p-5 sm:p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
          <div className="md:col-span-4 flex items-center bg-[#09090b] border border-white/[0.09] rounded-xl px-3.5">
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

          <div className="md:col-span-4 flex items-center bg-[#09090b] border border-white/[0.09] rounded-xl px-3.5">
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
              className="w-full py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white font-semibold text-sm transition cursor-pointer"
            >
              {loading ? 'Comparing...' : 'Compare'}
            </button>
          </div>
        </div>

        {/* Preset Matchups */}
        <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-white/[0.06] text-xs text-zinc-500">
          <span>Quick matchups:</span>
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
              className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/[0.03] hover:bg-white/[0.07] text-zinc-300 border border-white/[0.07] transition cursor-pointer"
            >
              @{a} vs @{b}
            </button>
          ))}
        </div>
      </form>

      {error && (
        <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/30 text-rose-200 text-xs sm:text-sm mb-8">
          {error}
        </div>
      )}

      {/* Side-by-Side Comparison Table */}
      {profileA && profileB && (
        <div className="surface-card rounded-2xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.08] bg-[#09090b]/90">
                  <th className="p-4 font-mono text-[11px] uppercase tracking-wider text-zinc-500 w-1/3">
                    Metric
                  </th>
                  <th className="p-4 w-1/3">
                    <a
                      href={`/audit/${profileA.username}`}
                      className="font-mono text-sm font-bold text-zinc-50 hover:text-rose-400 inline-flex items-center gap-1"
                    >
                      @{profileA.username} <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <span className="block text-xs font-normal text-zinc-500 truncate">
                      {profileA.niche || 'Creator'}
                    </span>
                  </th>
                  <th className="p-4 w-1/3">
                    <a
                      href={`/audit/${profileB.username}`}
                      className="font-mono text-sm font-bold text-zinc-50 hover:text-rose-400 inline-flex items-center gap-1"
                    >
                      @{profileB.username} <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <span className="block text-xs font-normal text-zinc-500 truncate">
                      {profileB.niche || 'Creator'}
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                <tr>
                  <td className="p-4 text-zinc-400">Audience Size</td>
                  <td className="p-4 font-mono font-semibold text-zinc-100">
                    {Number(profileA.followers_count || 0).toLocaleString()}
                  </td>
                  <td className="p-4 font-mono font-semibold text-zinc-100">
                    {Number(profileB.followers_count || 0).toLocaleString()}
                  </td>
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400">Engagement Rate</td>
                  <td className="p-4 font-mono font-bold text-emerald-400">
                    {profileA.engagement_rate ?? 0}%
                  </td>
                  <td className="p-4 font-mono font-bold text-emerald-400">
                    {profileB.engagement_rate ?? 0}%
                  </td>
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400">Last-12 Median Views</td>
                  <td className="p-4 font-mono text-zinc-100">
                    {Number(profileA.median_views_last_12 || 0) > 0
                      ? Number(profileA.median_views_last_12).toLocaleString()
                      : 'Image Feed'}
                  </td>
                  <td className="p-4 font-mono text-zinc-100">
                    {Number(profileB.median_views_last_12 || 0) > 0
                      ? Number(profileB.median_views_last_12).toLocaleString()
                      : 'Image Feed'}
                  </td>
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400">Est. Sponsored Post Range</td>
                  <td className="p-4 font-mono text-emerald-300">
                    ${Number(profileA.est_sponsor_rate_low || 0).toLocaleString()}–$
                    {Number(profileA.est_sponsor_rate_high || 0).toLocaleString()}
                  </td>
                  <td className="p-4 font-mono text-emerald-300">
                    ${Number(profileB.est_sponsor_rate_low || 0).toLocaleString()}–$
                    {Number(profileB.est_sponsor_rate_high || 0).toLocaleString()}
                  </td>
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400">Paid Ad Saturation</td>
                  <td className="p-4 font-mono text-amber-400">
                    {profileA.ad_saturation_pct ?? 0}%
                  </td>
                  <td className="p-4 font-mono text-amber-400">
                    {profileB.ad_saturation_pct ?? 0}%
                  </td>
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400">Bio Funnel Infrastructure</td>
                  <td className="p-4 font-mono text-xs text-sky-400">
                    {profileA.funnel_stack?.bio_platform || 'Direct URL'}
                  </td>
                  <td className="p-4 font-mono text-xs text-sky-400">
                    {profileB.funnel_stack?.bio_platform || 'Direct URL'}
                  </td>
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400">Comment-to-DM Automation</td>
                  <td className="p-4 text-xs text-zinc-200">
                    {profileA.funnel_stack?.uses_dm_automation ? 'Active Triggers' : 'None Detected'}
                  </td>
                  <td className="p-4 text-xs text-zinc-200">
                    {profileB.funnel_stack?.uses_dm_automation ? 'Active Triggers' : 'None Detected'}
                  </td>
                </tr>
                <tr className="bg-[#09090b]/50">
                  <td className="p-4 text-xs text-zinc-500">Full Account Reports</td>
                  <td className="p-4">
                    <a
                      href={`/audit/${profileA.username}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300"
                    >
                      Open @{profileA.username} Report <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </td>
                  <td className="p-4">
                    <a
                      href={`/audit/${profileB.username}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300"
                    >
                      Open @{profileB.username} Report <ArrowRight className="w-3.5 h-3.5" />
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
