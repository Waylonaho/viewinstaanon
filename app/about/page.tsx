import type { Metadata } from 'next';
import {
  ShieldCheck,
  CheckCircle2,
  Mail,
  ExternalLink,
  ArrowRight,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Methodology, Partner Media Kit & FTC Disclosure',
  description:
    'Data methodology, partner media kit, B2B software integration placements, and FTC editorial disclosure for ViewInstaAnon (Waysales LLC).',
};

export default function AboutAndMediaKitPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16">
      {/* Header */}
      <section className="surface-card rounded-3xl p-8 sm:p-12">
        <div className="max-w-3xl space-y-5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-rose-400 block">
            Methodology &amp; Partner Media Kit • 2026
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] text-zinc-50 leading-[1.08]">
            Transparent Public Instagram Research for Brands &amp; Agencies
          </h1>

          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            <strong>ViewInstaAnon</strong> (operated by <strong>Waysales LLC</strong>) provides public Instagram creator and brand diagnostics without requiring OAuth account connections. Media buyers, D2C founders, and creators use our reports to verify engagement consistency, inspect historical sponsorships, and benchmark link-in-bio funnels.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="mailto:partners@viewinstaanon.com?subject=Partnership%20Inquiry%20%E2%80%94%20ViewInstaAnon"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold transition"
            >
              <Mail className="w-4 h-4" />
              partners@viewinstaanon.com
            </a>
            <a
              href="#methodology"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-zinc-200 border border-white/[0.1] text-xs sm:text-sm font-semibold transition"
            >
              Read Data Methodology
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Coverage Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10 pt-8 border-t border-white/[0.07]">
          <div className="p-4 rounded-2xl bg-[#09090b] border border-white/[0.06]">
            <span className="text-xs text-zinc-500 block">Indexed Coverage</span>
            <span className="font-mono text-2xl sm:text-3xl font-extrabold text-zinc-50 mt-1 block">500+</span>
            <span className="text-[11px] text-emerald-400 mt-1 block">Public brand &amp; creator reports</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#09090b] border border-white/[0.06]">
            <span className="text-xs text-zinc-500 block">Tracked Verticals</span>
            <span className="font-mono text-2xl sm:text-3xl font-extrabold text-zinc-50 mt-1 block">10 Indexes</span>
            <span className="text-[11px] text-sky-400 mt-1 block">D2C, SaaS, Finance, Beauty &amp; more</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#09090b] border border-white/[0.06]">
            <span className="text-xs text-zinc-500 block">Browser Utilities</span>
            <span className="font-mono text-2xl sm:text-3xl font-extrabold text-zinc-50 mt-1 block">4 Tools</span>
            <span className="text-[11px] text-amber-400 mt-1 block">Compare, Bio Grader, Safe-Zone, URL</span>
          </div>

          <div className="p-4 rounded-2xl bg-[#09090b] border border-white/[0.06]">
            <span className="text-xs text-zinc-500 block">Account Access</span>
            <span className="font-mono text-2xl sm:text-3xl font-extrabold text-zinc-50 mt-1 block">No Login</span>
            <span className="text-[11px] text-rose-400 mt-1 block">Public metadata analysis only</span>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="methodology" className="space-y-6">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-wider text-rose-400 block mb-1">
            Calculation Standards
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-zinc-50">
            How Each Report Metric Is Computed
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="surface-card rounded-2xl p-6 space-y-2">
            <h3 className="text-sm font-bold text-zinc-100">1. Last-12 Median Reel Views</h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Arithmetic averages on short-form video are easily distorted by a single viral outlier. We sort video play counts across the most recent 12 posts and take the statistical median to reflect predictable baseline reach.
            </p>
          </div>

          <div className="surface-card rounded-2xl p-6 space-y-2">
            <h3 className="text-sm font-bold text-zinc-100">2. Estimated Sponsored Post Valuation</h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Indicative deliverable ranges combine median effective reach with category CPM tiers ($22 general D2C, $28 fitness/beauty/agency, $38 finance/B2B SaaS) and an engagement-rate multiplier.
            </p>
          </div>

          <div className="surface-card rounded-2xl p-6 space-y-2">
            <h3 className="text-sm font-bold text-zinc-100">3. Paid Ad Saturation Percentage</h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              We inspect recent post captions and tags for explicit sponsorship disclosures (#ad, #partner), recurring affiliate codes, and commercial brand callouts to quantify commercial inventory share.
            </p>
          </div>

          <div className="surface-card rounded-2xl p-6 space-y-2">
            <h3 className="text-sm font-bold text-zinc-100">4. Outlier Hook Multiplier</h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Each post’s combined interactions are divided by the account’s rolling baseline to surface posts outperforming normal cadence by 2.2x to 4x+ and isolate their opening hook structure.
            </p>
          </div>
        </div>
      </section>

      {/* Partner Integration Placements */}
      <section id="placements" className="space-y-6">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-wider text-sky-400 block mb-1">
            Software Partnerships
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-zinc-50">
            Contextual Workflow Placements
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            We recommend vetted creator-economy and marketing SaaS tools at the exact point a user identifies a workflow gap.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="surface-card rounded-2xl p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                Placement 01 • Account Reports
              </span>
              <h3 className="text-base font-bold text-zinc-100 pt-1">
                Diagnostic Stack Recommendations
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Inside every <code className="font-mono text-zinc-300">/audit/[username]</code> report, our routing logic evaluates funnel gaps (such as missing DM automation or link-in-bio storefronts) and surfaces the matching software partner.
              </p>
            </div>
            <a
              href="/audit/hormozi"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 transition"
            >
              View Live Account Report <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="surface-card rounded-2xl p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Placement 02 • Comparison Hubs
              </span>
              <h3 className="text-base font-bold text-zinc-100 pt-1">
                Software Alternative &amp; Category Pages
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Dedicated comparison guides (<code className="font-mono text-zinc-300">/vs/hypeauditor</code>, <code className="font-mono text-zinc-300">/vs/modash</code>, <code className="font-mono text-zinc-300">/vs/sprout-social</code>) and 10 vertical benchmark leaderboards.
              </p>
            </div>
            <a
              href="/vs/hypeauditor"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition"
            >
              View Comparison Page <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Compliance & FTC Disclosure */}
      <section className="surface-card rounded-3xl p-8 sm:p-10 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-zinc-50">
              Compliance, Traffic Policy &amp; FTC Disclosure
            </h2>
            <p className="text-xs text-zinc-400">
              Adherence to partner program terms, search quality guidelines, and FTC 16 CFR Part 255.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#09090b] border border-white/[0.06] flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-zinc-100">No Brand-Term Bidding</h3>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                We do not bid on partner trademarks, brand terms, or misspellings in paid search campaigns, nor do we use forced redirects or cookie-stuffing scripts.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#09090b] border border-white/[0.06] flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-zinc-100">Public Data &amp; Opt-Out Controls</h3>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                All metrics are calculated from publicly accessible profile data, with self-service profile removal available anytime via our Opt-Out page.
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#09090b] border border-white/[0.06] text-xs text-zinc-300 leading-relaxed space-y-2">
          <p className="font-mono font-semibold text-zinc-100 uppercase tracking-wider text-[11px]">
            FTC Affiliate &amp; Editorial Disclosure
          </p>
          <p>
            ViewInstaAnon is an independent software and analytics publication owned and operated by <strong>Waysales LLC</strong>. Certain outbound links to third-party creator tools and marketing software across our reports, comparison pages, and utilities are affiliate or referral links. If you click a partner link and subscribe to a paid plan, Waysales LLC may earn a referral commission at no extra cost to you.
          </p>
          <p className="text-zinc-500">
            Commercial partnerships never alter our engagement formulas, median view calculations, or category benchmark rankings.
          </p>
        </div>

        <div className="pt-4 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-zinc-400">
          <div>
            <strong className="text-zinc-200">Operator:</strong> Waysales LLC (South Carolina, USA) •{' '}
            <a href="mailto:partners@viewinstaanon.com" className="text-rose-400 hover:underline">
              partners@viewinstaanon.com
            </a>
          </div>
          <div className="flex gap-4">
            <a href="/privacy" className="hover:text-zinc-100 transition">Privacy</a>
            <a href="/terms" className="hover:text-zinc-100 transition">Terms</a>
            <a href="/opt-out" className="hover:text-zinc-100 transition">Opt-Out</a>
          </div>
        </div>
      </section>
    </div>
  );
}
