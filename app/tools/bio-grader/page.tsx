'use client';

import { useState } from 'react';
import { Copy, Check, ArrowUpRight, Layers, Mail, Store } from 'lucide-react';
import { AFFILIATE_LINKS } from '@/lib/affiliates';
import TrackedAffiliateLink from '@/components/TrackedAffiliateLink';
import ContextualToolCallout from '@/components/ContextualToolCallout';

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
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-rose-500 block mb-2">
          Free Bio Tool
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-50 mb-2">
          Instagram Bio Grader
        </h1>
        <p className="text-sm text-zinc-400 leading-relaxed">
          See if your bio clearly explains what you do and gives people a reason to click—plus get three 150-character rewrites you can copy right away.
        </p>
      </div>

      <form onSubmit={handleGrade} className="surface-card p-6 space-y-4 mb-8">
        <div>
          <label className="font-mono text-[11px] uppercase tracking-[0.06em] text-zinc-400 block mb-1.5">
            What You Do / Niche
          </label>
          <input
            type="text"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            placeholder="e.g., B2B SaaS, Strength Coaching, D2C Skincare"
            className="w-full px-4 py-2.5 bg-[#09090b] border border-white/[0.12] text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-rose-500"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="font-mono text-[11px] uppercase tracking-[0.06em] text-zinc-400">
              Current Bio
            </label>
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
            className="w-full px-4 py-3 bg-[#09090b] border border-white/[0.12] text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-rose-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white font-bold text-xs uppercase tracking-[0.05em] transition-colors cursor-pointer"
        >
          {loading ? 'Grading Bio...' : 'Grade & Write 3 New Options'}
        </button>
      </form>

      {result?.error && (
        <div className="p-4 bg-amber-950/30 border border-amber-500/40 text-amber-200 text-xs sm:text-sm mb-8">
          {result.error}
        </div>
      )}

      {result && !result.error && (
        <div className="space-y-6 mb-10">
          <div className="surface-card p-6 flex items-center gap-6">
            <div className="w-20 h-20 bg-[#09090b] border border-rose-500/40 flex flex-col items-center justify-center shrink-0">
              <span className="font-mono text-2xl font-bold text-rose-500">{result.score}</span>
              <span className="font-mono text-[10px] text-zinc-500 uppercase">/ 100</span>
            </div>
            <div>
              <h2 className="text-base font-bold text-zinc-100 mb-1">Score Breakdown</h2>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{result.critique}</p>
            </div>
          </div>

          <div className="space-y-3">
            {result.rewrites?.map((rw: any, i: number) => (
              <div key={i} className="surface-card p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-emerald-400">{rw.angle}</span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(rw.text);
                      setCopiedIdx(i);
                      setTimeout(() => setCopiedIdx(null), 2000);
                    }}
                    className="font-mono text-[11px] uppercase text-zinc-400 hover:text-zinc-100 flex items-center gap-1 cursor-pointer"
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

      {result && !result.error && (
        <div className="mb-10">
          <ContextualToolCallout
            label="Next Step"
            headline="Give that new bio a link worth clicking"
            body="Give visitors a place to explore your links, products, or media kit. You can build a link-in-bio page with Beacons."
            partner="beacons"
            href={AFFILIATE_LINKS.beacons}
            placement="bio_grader_result_callout"
            ctaText="Explore Beacons"
          />
        </div>
      )}

      {/* Destination Tools */}
      <div className="surface-card p-6 space-y-4">
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-sky-400">
            Bio Link Options
          </span>
          <h2 className="text-lg font-bold text-zinc-100 mt-0.5">
            Where should your bio link send people?
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            A clear bio works best when it points to a fast mobile page built to collect emails or sell products.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-l border-white/[0.12]">
          <TrackedAffiliateLink
            partner="beacons"
            href={AFFILIATE_LINKS.beacons}
            placement="bio_grader_tool"
            className="p-4 bg-[#09090b] hover:bg-[#0d0d10] border-r border-b border-white/[0.12] transition-colors flex flex-col justify-between space-y-3"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Store className="w-4 h-4 text-rose-500" />
                <span className="font-mono text-[10px] text-zinc-500 uppercase">Store</span>
              </div>
              <h3 className="text-sm font-bold text-zinc-100">Beacons.ai</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Simple link-in-bio shop, digital downloads, and auto-updating media kit.
              </p>
            </div>
            <span className="font-mono text-[11px] font-bold text-sky-400 inline-flex items-center gap-1">
              Open Free <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </TrackedAffiliateLink>

          <TrackedAffiliateLink
            partner="systemeio"
            href={AFFILIATE_LINKS.systemeio}
            placement="bio_grader_tool"
            className="p-4 bg-[#09090b] hover:bg-[#0d0d10] border-r border-b border-white/[0.12] transition-colors flex flex-col justify-between space-y-3"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Layers className="w-4 h-4 text-emerald-400" />
                <span className="font-mono text-[10px] text-zinc-500 uppercase">Funnels</span>
              </div>
              <h3 className="text-sm font-bold text-zinc-100">Systeme.io</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Landing pages, course hosting, and automated emails in one place.
              </p>
            </div>
            <span className="font-mono text-[11px] font-bold text-sky-400 inline-flex items-center gap-1">
              Build Free <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </TrackedAffiliateLink>

          <TrackedAffiliateLink
            partner="beehiiv"
            href={AFFILIATE_LINKS.beehiiv}
            placement="bio_grader_tool"
            className="p-4 bg-[#09090b] hover:bg-[#0d0d10] border-r border-b border-white/[0.12] transition-colors flex flex-col justify-between space-y-3"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Mail className="w-4 h-4 text-amber-400" />
                <span className="font-mono text-[10px] text-zinc-500 uppercase">Email</span>
              </div>
              <h3 className="text-sm font-bold text-zinc-100">Beehiiv</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Turn Instagram clicks into newsletter readers you can email anytime.
              </p>
            </div>
            <span className="font-mono text-[11px] font-bold text-sky-400 inline-flex items-center gap-1">
              Start Free <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </TrackedAffiliateLink>
        </div>
      </div>
    </div>
  );
}
