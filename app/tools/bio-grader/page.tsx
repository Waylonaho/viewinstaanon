'use client';

import { useState } from 'react';
import { Copy, Check, ArrowUpRight, Layers, Mail, Store } from 'lucide-react';
import { AFFILIATE_LINKS } from '@/lib/affiliates';

export default function BioGraderPage() {
  const [bio, setBio] = useState('');
  const [niche, setNiche] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  async function handleGrade(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/bio-grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bio, niche }),
      });
      const data = await res.json();
      setResult(data);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="mb-8">
        <span className="font-mono text-[11px] uppercase tracking-wider text-rose-400 block mb-2">
          Profile Conversion Utility
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-zinc-50 mb-2">
          Instagram Bio Conversion Grader
        </h1>
        <p className="text-sm text-zinc-400 leading-relaxed">
          Evaluate positioning clarity, authority proof, and call-to-action friction—and generate three 150-character bio variations tailored to your category.
        </p>
      </div>

      <form onSubmit={handleGrade} className="surface-card rounded-2xl p-6 space-y-4 mb-8">
        <div>
          <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
            Category or Offer
          </label>
          <input
            type="text"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            placeholder="e.g., B2B SaaS, Strength Coaching, D2C Skincare"
            className="w-full px-4 py-2.5 rounded-xl bg-[#09090b] border border-white/[0.1] text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-rose-500"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-zinc-300">Current Instagram Bio</label>
            <span className={`font-mono text-[11px] ${bio.length > 150 ? 'text-amber-400' : 'text-zinc-500'}`}>
              {bio.length} / 150 chars
            </span>
          </div>
          <textarea
            rows={4}
            required
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Paste your current bio lines here..."
            className="w-full px-4 py-3 rounded-xl bg-[#09090b] border border-white/[0.1] text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-rose-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white font-semibold text-sm transition cursor-pointer"
        >
          {loading ? 'Evaluating Bio Positioning...' : 'Evaluate & Draft Rewrites'}
        </button>
      </form>

      {result && !result.error && (
        <div className="space-y-6 mb-10">
          <div className="surface-card rounded-2xl p-6 flex items-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-[#09090b] border border-rose-500/30 flex flex-col items-center justify-center shrink-0">
              <span className="font-mono text-2xl font-extrabold text-rose-400">{result.score}</span>
              <span className="font-mono text-[10px] text-zinc-500 uppercase">/ 100</span>
            </div>
            <div>
              <h2 className="text-base font-bold text-zinc-100 mb-1">Conversion Assessment</h2>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{result.critique}</p>
            </div>
          </div>

          <div className="space-y-3">
            {result.rewrites?.map((rw: any, i: number) => (
              <div key={i} className="surface-card rounded-xl p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-semibold text-emerald-400">{rw.angle}</span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(rw.text);
                      setCopiedIdx(i);
                      setTimeout(() => setCopiedIdx(null), 2000);
                    }}
                    className="text-xs text-zinc-400 hover:text-zinc-100 flex items-center gap-1 cursor-pointer"
                  >
                    {copiedIdx === i ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedIdx === i ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <p className="text-sm text-zinc-100 whitespace-pre-line leading-relaxed">{rw.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Link-in-Bio Destination & Funnel Stack */}
      <div className="surface-card rounded-2xl p-6 space-y-4">
        <div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-400">
            Destination Infrastructure
          </span>
          <h2 className="text-lg font-bold text-zinc-100 mt-0.5">
            Where Does Your Bio Link Send Profile Traffic?
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Pair a clear bio hook with a fast mobile landing page built to capture emails or digital checkout orders.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <a
            href={AFFILIATE_LINKS.beacons}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="p-4 rounded-xl bg-[#09090b] border border-white/[0.07] hover:border-sky-500/40 transition flex flex-col justify-between space-y-3"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Store className="w-4 h-4 text-rose-400" />
                <span className="font-mono text-[10px] text-zinc-500">Storefront</span>
              </div>
              <h3 className="text-sm font-bold text-zinc-100">Beacons.ai</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Mobile link-in-bio shop, digital product checkout, and auto-updating media kit.
              </p>
            </div>
            <span className="text-xs font-semibold text-sky-400 inline-flex items-center gap-1">
              Launch Free Store <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </a>

          <a
            href={AFFILIATE_LINKS.systemeio}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="p-4 rounded-xl bg-[#09090b] border border-white/[0.07] hover:border-sky-500/40 transition flex flex-col justify-between space-y-3"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Layers className="w-4 h-4 text-emerald-400" />
                <span className="font-mono text-[10px] text-zinc-500">Funnels</span>
              </div>
              <h3 className="text-sm font-bold text-zinc-100">Systeme.io</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Opt-in landing pages, course hosting, and automated email sequences in one dashboard.
              </p>
            </div>
            <span className="text-xs font-semibold text-sky-400 inline-flex items-center gap-1">
              Build Free Funnel <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </a>

          <a
            href={AFFILIATE_LINKS.beehiiv}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="p-4 rounded-xl bg-[#09090b] border border-white/[0.07] hover:border-sky-500/40 transition flex flex-col justify-between space-y-3"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Mail className="w-4 h-4 text-amber-400" />
                <span className="font-mono text-[10px] text-zinc-500">Newsletter</span>
              </div>
              <h3 className="text-sm font-bold text-zinc-100">Beehiiv</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Convert Instagram profile clicks into owned newsletter subscribers with built-in monetization.
              </p>
            </div>
            <span className="text-xs font-semibold text-sky-400 inline-flex items-center gap-1">
              Start on Beehiiv <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
