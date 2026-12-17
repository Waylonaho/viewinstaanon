import BrandMark from '@/components/BrandMark';

const STRIPE_PORTAL_URL = 'https://billing.stripe.com/p/login/28E14n6FFd3fgpK8K52VG00';

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/[0.09] bg-[#09090b] pt-14 pb-10 px-4 sm:px-6 text-xs text-zinc-500 print:hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.09]">
          <div className="md:col-span-4 space-y-3.5">
            <a href="/" className="inline-flex items-center gap-2.5">
              <BrandMark size={22} />
              <span
                className="text-sm font-bold tracking-[-0.02em] text-zinc-100 uppercase"
                style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}
              >
                ViewInsta<span className="text-rose-600">Anon</span>
              </span>
            </a>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-xs">
              Public Instagram account research for brand partnerships, agency media buyers, and independent creators. No account login required.
            </p>
            <p className="font-mono text-[11px] text-zinc-500">
              Waysales LLC | partners@viewinstaanon.com
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-300 font-bold">
              Industry Indexes
            </h3>
            <ul className="space-y-2 text-zinc-400">
              <li><a href="/niche/d2c-fitness-supplements" className="hover:text-zinc-100 transition-colors">D2C Fitness &amp; Supplements</a></li>
              <li><a href="/niche/skincare-beauty-cosmetics" className="hover:text-zinc-100 transition-colors">Skincare &amp; Cosmetics</a></li>
              <li><a href="/niche/b2b-saas-ai-tools" className="hover:text-zinc-100 transition-colors">B2B SaaS &amp; AI</a></li>
              <li><a href="/niche/ecommerce-fashion-apparel" className="hover:text-zinc-100 transition-colors">Fashion &amp; Apparel</a></li>
              <li><a href="/niche/personal-finance-investing" className="hover:text-zinc-100 transition-colors">Finance &amp; Investing</a></li>
              <li><a href="/niche/digital-marketing-growth-agencies" className="hover:text-zinc-100 transition-colors">Growth Agencies</a></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-300 font-bold">
              Research &amp; Tools
            </h3>
            <ul className="space-y-2 text-zinc-400">
              <li><a href="/compare" className="hover:text-zinc-100 transition-colors">Side-by-Side Account Compare</a></li>
              <li><a href="/tools/bio-grader" className="hover:text-zinc-100 transition-colors">Bio Conversion Grader</a></li>
              <li><a href="/tools/safe-zone" className="hover:text-zinc-100 transition-colors">Reels Safe-Zone Overlay</a></li>
              <li><a href="/tools/utm-stripper" className="hover:text-zinc-100 transition-colors">Tracking Link Cleaner</a></li>
              <li><a href="/vs/hypeauditor" className="hover:text-zinc-100 transition-colors">vs. HypeAuditor</a></li>
              <li><a href="/vs/modash" className="hover:text-zinc-100 transition-colors">vs. Modash</a></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2.5">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.08em] text-zinc-300 font-bold">
              Account &amp; Legal
            </h3>
            <ul className="space-y-2 text-zinc-400">
              <li>
                <a href="/restore-pro" className="text-rose-500 hover:text-rose-400 font-bold transition-colors">
                  Restore Pro Access
                </a>
              </li>
              <li>
                <a
                  href={STRIPE_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-zinc-100 transition-colors"
                >
                  Manage Billing
                </a>
              </li>
              <li><a href="/about" className="hover:text-zinc-100 transition-colors">Methodology &amp; Disclosure</a></li>
              <li><a href="/privacy" className="hover:text-zinc-100 transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-zinc-100 transition-colors">Terms of Service</a></li>
              <li><a href="/opt-out" className="hover:text-zinc-100 transition-colors">Data Opt-Out</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] text-zinc-500">
          <p>© {new Date().getFullYear()} Waysales LLC. Not affiliated with Instagram or Meta.</p>
          <a href="/sitemap.xml" className="font-mono hover:text-zinc-300 transition-colors">
            sitemap.xml
          </a>
        </div>
      </div>
    </footer>
  );
}
