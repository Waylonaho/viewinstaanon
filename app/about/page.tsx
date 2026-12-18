import type { Metadata } from 'next';
import {
  ShieldCheck,
  CheckCircle2,
  Mail,
  ExternalLink,
  ArrowRight,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'How It Works, Media Kit & Affiliate Disclosure',
  description:
    'How ViewInstaAnon calculates Instagram stats, partner placements, and FTC disclosure for Waysales LLC.',
};

export default function AboutAndMediaKitPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16">
      {/* Header */}
      <section className="surface-card p-8 sm:p-12">
        <div className="max-w-3xl space-y-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-rose-500 block">
            How It Works &amp; Media Kit • 2026
          </span>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-zinc-50 leading-[1.06]">
            Plain-English Instagram Research With No Login Required
          </h1>

          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            <strong>ViewInstaAnon</strong> (run by <strong>Waysales LLC</strong>) lets brands, creators, and small teams check any public Instagram account without connecting their own login. You can see typical Reel views, past brand deals, and where bio links actually go.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="mailto:partners@viewinstaanon.com?subject=Partnership%20Inquiry%20%E2%80%94%20ViewInstaAnon"
              className="inline-flex items-center gap-2 px-5 py-3 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold uppercase tracking-[0.05em] transition-colors"
            >
              <Mail className="w-4 h-4" />
              partners@viewinstaanon.com
            </a>
            <a
              href="#methodology"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#09090b] hover:bg-zinc-900 text-zinc-200 border border-white/[0.14] text-xs font-bold uppercase tracking-[0.05em] transition-colors"
            >
              How We Do the Math
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Coverage Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-white/[0.09] mt-10">
          <div className="p-4 bg-[#09090b] border-r border-b border-white/[0.09]">
            <span className="font-mono text-[10px] uppercase text-zinc-500 block">Accounts Checked</span>
            <span className="font-mono text-2xl sm:text-3xl font-bold text-zinc-50 mt-1 block">500+</span>
            <span className="text-[11px] text-emerald-400 mt-1 block">Public brands &amp; creators</span>
          </div>

          <div className="p-4 bg-[#09090b] border-r border-b border-white/[0.09]">
            <span className="font-mono text-[10px] uppercase text-zinc-500 block">Categories</span>
            <span className="font-mono text-2xl sm:text-3xl font-bold text-zinc-50 mt-1 block">10 Lists</span>
            <span className="text-[11px] text-sky-400 mt-1 block">Fitness, SaaS, Finance, Beauty &amp; more</span>
          </div>

          <div className="p-4 bg-[#09090b] border-r border-b border-white/[0.09]">
            <span className="font-mono text-[10px] uppercase text-zinc-500 block">Free Tools</span>
            <span className="font-mono text-2xl sm:text-3xl font-bold text-zinc-50 mt-1 block">4 Tools</span>
            <span className="text-[11px] text-amber-400 mt-1 block">Compare, Bio Grader, Safe-Zone, Links</span>
          </div>

          <div className="p-4 bg-[#09090b] border-r border-b border-white/[0.09]">
            <span className="font-mono text-[10px] uppercase text-zinc-500 block">Instagram Login</span>
            <span className="font-mono text-2xl sm:text-3xl font-bold text-zinc-50 mt-1 block">None</span>
            <span className="text-[11px] text-rose-500 mt-1 block">Public profiles only</span>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="methodology" className="space-y-6">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500 block mb-1">
            The Math
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-zinc-50">
            How every number on a report is figured out
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/[0.09]">
          <div className="p-6 bg-[#111114] border-r border-b border-white/[0.09] space-y-2">
            <h3 className="text-sm font-bold text-zinc-100">1. Typical views (last 12 posts)</h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              One lucky viral Reel can throw off a normal average by 10x. We sort the last 12 video view counts and pick the middle number so you see what a normal post actually gets.
            </p>
          </div>

          <div className="p-6 bg-[#111114] border-r border-b border-white/[0.09] space-y-2">
            <h3 className="text-sm font-bold text-zinc-100">2. Rough price per post</h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              We multiply typical reach by standard category rates ($22 general brands, $28 fitness/beauty/agencies, $38 finance/B2B software) and adjust slightly for engagement.
            </p>
          </div>

          <div className="p-6 bg-[#111114] border-r border-b border-white/[0.09] space-y-2">
            <h3 className="text-sm font-bold text-zinc-100">3. How often they post ads</h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              We read recent captions for #ad tags, #partner tags, discount codes, and brand callouts to show what share of their feed is paid promo.
            </p>
          </div>

          <div className="p-6 bg-[#111114] border-r border-b border-white/[0.09] space-y-2">
            <h3 className="text-sm font-bold text-zinc-100">4. Standout hooks</h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              We compare each post against the account&apos;s usual likes and views to flag posts that jumped 2.2x to 4x+ higher, then break down the opening line that grabbed attention.
            </p>
          </div>
        </div>
      </section>

      {/* Partner Integration Placements */}
      <section id="placements" className="space-y-6">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500 block mb-1">
            Partnerships
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-zinc-50">
            Where partner tools appear
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            We suggest helpful creator and marketing software right where a user runs into a gap.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/[0.09]">
          <div className="p-6 bg-[#111114] border-r border-b border-white/[0.09] flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] px-2 py-0.5 bg-sky-500/10 text-sky-400 border border-sky-500/30">
                01 • Account Reports
              </span>
              <h3 className="text-base font-bold text-zinc-100 pt-1">
                Suggested Tools Inside Reports
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                On every <code className="font-mono text-zinc-300">/audit/[username]</code> page, we look at what an account is missing (like DM automation or a link-in-bio store) and point to a tool that fits.
              </p>
            </div>
            <a
              href="/audit/hormozi"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-sky-400 hover:underline"
            >
              See a Live Report <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="p-6 bg-[#111114] border-r border-b border-white/[0.09] flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                02 • Comparison Pages
              </span>
              <h3 className="text-base font-bold text-zinc-100 pt-1">
                Tool Comparisons &amp; Category Lists
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Side-by-side alternative pages (<code className="font-mono text-zinc-300">/vs/hypeauditor</code>, <code className="font-mono text-zinc-300">/vs/modash</code>, <code className="font-mono text-zinc-300">/vs/sprout-social</code>) plus 10 category leaderboards.
              </p>
            </div>
            <a
              href="/vs/hypeauditor"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-emerald-400 hover:underline"
            >
              See a Comparison Page <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Compliance & FTC Disclosure */}
      <section className="surface-card p-8 sm:p-10 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-zinc-50">
              Rules, Privacy &amp; Affiliate Disclosure
            </h2>
            <p className="text-xs text-zinc-400">
              Straight talk on how we run ads, handle public data, and make money.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-white/[0.09]">
          <div className="p-4 bg-[#09090b] border-r border-b border-white/[0.09] flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-zinc-100">No Trademark Ad Bidding</h3>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                We don&apos;t bid on partner brand names or misspellings in search ads, and we don&apos;t use sneaky redirects.
              </p>
            </div>
          </div>

          <div className="p-4 bg-[#09090b] border-r border-b border-white/[0.09] flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-zinc-100">Public Data &amp; Easy Removal</h3>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                Every report only uses public profile info. If you want your own handle taken down, use the Opt-Out page anytime.
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 bg-[#09090b] border border-white/[0.09] text-xs text-zinc-300 leading-relaxed space-y-2">
          <p className="font-mono font-bold text-zinc-100 uppercase tracking-[0.06em] text-[11px]">
            FTC Affiliate Disclosure
          </p>
          <p>
            ViewInstaAnon is run by <strong>Waysales LLC</strong>. Some links to third-party creator and marketing tools on this site are affiliate or referral links. If you click one and buy a paid plan, Waysales LLC may earn a commission at no extra cost to you.
          </p>
          <p className="text-zinc-500">
            Affiliate links never change how we calculate engagement rates, typical views, or leaderboard rankings.
          </p>
        </div>

        <div className="pt-4 border-t border-white/[0.09] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-zinc-400">
          <div>
            <strong className="text-zinc-200">Operated by:</strong> Waysales LLC (South Carolina, USA) •{' '}
            <a href="mailto:partners@viewinstaanon.com" className="text-rose-500 hover:underline">
              partners@viewinstaanon.com
            </a>
          </div>
          <div className="flex gap-4 font-mono text-[11px] uppercase">
            <a href="/privacy" className="hover:text-zinc-100 transition-colors">Privacy</a>
            <a href="/terms" className="hover:text-zinc-100 transition-colors">Terms</a>
            <a href="/opt-out" className="hover:text-zinc-100 transition-colors">Opt-Out</a>
          </div>
        </div>
      </section>
    </div>
  );
}
