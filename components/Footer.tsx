import BrandMark from '@/components/BrandMark';

const STRIPE_PORTAL_URL = 'https://billing.stripe.com/p/login/28E14n6FFd3fgpK8K52VG00';

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/[0.07] bg-[#08080a] pt-14 pb-10 px-4 sm:px-6 mt-24 text-xs text-zinc-500 print:hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.06]">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-3.5">
            <a href="/" className="inline-flex items-center gap-2.5">
              <BrandMark size={24} />
              <span className="text-base font-bold tracking-[-0.03em] text-zinc-100">
                ViewInsta<span className="text-rose-500">Anon</span>
              </span>
            </a>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-xs">
              Public Instagram account research for brand partnerships, agency media buyers, and independent creators. No account login required.
            </p>
            <p className="font-mono text-[11px] text-zinc-500">
              Operated by Waysales LLC • partners@viewinstaanon.com
            </p>
          </div>

          {/* Column 1: Industry Benchmarks */}
          <div className="md:col-span-3 space-y-2.5">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-300 font-semibold">
              Industry Indexes
            </h3>
            <ul className="space-y-2 text-zinc-400">
              <li><a href="/niche/d2c-fitness-supplements" className="hover:text-zinc-100 transition">D2C Fitness &amp; Supplements</a></li>
              <li><a href="/niche/skincare-beauty-cosmetics" className="hover:text-zinc-100 transition">Skincare &amp; Cosmetics</a></li>
              <li><a href="/niche/b2b-saas-ai-tools" className="hover:text-zinc-100 transition">B2B SaaS &amp; AI</a></li>
              <li><a href="/niche/ecommerce-fashion-apparel" className="hover:text-zinc-100 transition">Fashion &amp; Apparel</a></li>
              <li><a href="/niche/personal-finance-investing" className="hover:text-zinc-100 transition">Finance &amp; Investing</a></li>
              <li><a href="/niche/digital-marketing-growth-agencies" className="hover:text-zinc-100 transition">Growth Agencies</a></li>
            </ul>
          </div>

          {/* Column 2: Tools & Comparisons */}
          <div className="md:col-span-3 space-y-2.5">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-300 font-semibold">
              Research &amp; Tools
            </h3>
            <ul className="space-y-2 text-zinc-400">
              <li><a href="/compare" className="hover:text-zinc-100 transition">Side-by-Side Account Compare</a></li>
              <li><a href="/tools/bio-grader" className="hover:text-zinc-100 transition">Bio Conversion Grader</a></li>
              <li><a href="/tools/safe-zone" className="hover:text-zinc-100 transition">Reels Safe-Zone Overlay</a></li>
              <li><a href="/tools/utm-stripper" className="hover:text-zinc-100 transition">Tracking Link Cleaner</a></li>
              <li><a href="/vs/hypeauditor" className="hover:text-zinc-100 transition">vs. HypeAuditor</a></li>
              <li><a href="/vs/modash" className="hover:text-zinc-100 transition">vs. Modash</a></li>
            </ul>
          </div>

          {/* Column 3: Account & Legal */}
          <div className="md:col-span-2 space-y-2.5">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-300 font-semibold">
              Account &amp; Legal
            </h3>
            <ul className="space-y-2 text-zinc-400">
              <li>
                <a href="/restore-pro" className="text-rose-400 hover:text-rose-300 font-medium transition">
                  Restore Pro Access
                </a>
              </li>
              <li>
                <a
                  href={STRIPE_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-zinc-100 transition"
                >
                  Manage Billing
                </a>
              </li>
              <li><a href="/about" className="hover:text-zinc-100 transition">Methodology &amp; Disclosure</a></li>
              <li><a href="/privacy" className="hover:text-zinc-100 transition">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-zinc-100 transition">Terms of Service</a></li>
              <li><a href="/opt-out" className="hover:text-zinc-100 transition">Data Opt-Out</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] text-zinc-500">
          <p>© {new Date().getFullYear()} Waysales LLC. All rights reserved. Not affiliated with Instagram or Meta.</p>
          <a href="/sitemap.xml" className="font-mono hover:text-zinc-300 transition">
            sitemap.xml
          </a>
        </div>
      </div>
    </footer>
  );
}
