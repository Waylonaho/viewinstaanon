const STRIPE_PORTAL_URL = 'https://billing.stripe.com/p/login/28E14n6FFd3fgpK8K52VG00';

export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-800/80 py-8 px-4 mt-16 text-xs text-slate-500 print:hidden">
      <div className="max-w-6xl mx-auto space-y-4">
        <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-2 text-slate-400 pb-4 border-b border-slate-900">
          <span className="text-slate-600 font-semibold">Industry Benchmarks:</span>
          <a href="/niche/d2c-fitness-supplements" className="hover:text-white transition">Fitness &amp; Supplements</a>
          <a href="/niche/skincare-beauty-cosmetics" className="hover:text-white transition">Skincare &amp; Beauty</a>
          <a href="/niche/b2b-saas-ai-tools" className="hover:text-white transition">B2B SaaS &amp; AI</a>
          <a href="/niche/ecommerce-fashion-apparel" className="hover:text-white transition">Fashion &amp; Apparel</a>
          <a href="/niche/personal-finance-investing" className="hover:text-white transition">Finance &amp; Investing</a>
          <a href="/niche/digital-marketing-growth-agencies" className="hover:text-white transition">Marketing Agencies</a>
        </div>

        <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-2 text-slate-400 pb-4 border-b border-slate-900">
          <span className="text-slate-600 font-semibold">Compare Alternatives:</span>
          <a href="/vs/hypeauditor" className="hover:text-white transition">HypeAuditor Alternative</a>
          <a href="/vs/modash" className="hover:text-white transition">Modash Alternative</a>
          <a href="/vs/sprout-social" className="hover:text-white transition">Sprout Social Alternative</a>
          <a href="/vs/social-blade" className="hover:text-white transition">Social Blade Alternative</a>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} ViewInstaAnon. Zero-footprint public social intelligence.</p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-5 text-slate-400">
            <a href="/restore-pro" className="text-rose-400 hover:text-rose-300 font-medium transition">
              Restore Pro Pass
            </a>
            <a
              href={STRIPE_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white font-medium transition"
            >
              Manage Billing / Subscription
            </a>
            <a href="/about" className="hover:text-white transition">About &amp; Disclosure</a>
            <a href="/privacy" className="hover:text-white transition">Privacy</a>
            <a href="/terms" className="hover:text-white transition">Terms</a>
            <a href="/opt-out" className="hover:text-white transition">Opt-Out</a>
            <a href="/sitemap.xml" className="hover:text-white transition">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
