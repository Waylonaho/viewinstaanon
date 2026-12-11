import type { Metadata } from "next";
import Script from "next/script";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ViewInstaAnon — B2B Creator & Competitor Instagram X-Ray",
    template: "%s | ViewInstaAnon"
  },
  description: "Zero-login Instagram competitor intelligence. Audit creator sponsorships, isolate 3x+ viral Reel hooks, and reverse-engineer link-in-bio funnels.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-950 text-slate-100 min-h-screen flex flex-col antialiased selection:bg-rose-500/30 selection:text-rose-200">
        <Script id="impact-tracking-script" strategy="beforeInteractive">
          {`(function(i,m,p,a,c,t){c.ire_o=p;c[p]=c[p]||function(){(c[p].a=c[p].a||[]).push(arguments)};t=a.createElement(m);var z=a.getElementsByTagName(m)[0];t.async=1;t.src=i;z.parentNode.insertBefore(t,z)})('https://utt.impactcdn.com/P-A6078345-dc7d-4e4c-b3f1-39ea87b83d491.js','script','impactStat',document,window);impactStat('transformLinks');impactStat('trackImpression');`}
        </Script>

        {/* Global Navigation */}
        <header className="w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 print:hidden">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight text-white">
                ViewInsta<span className="text-rose-500">Anon</span>
              </span>
              <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded-full">
                B2B X-Ray
              </span>
            </a>

            <nav className="flex items-center gap-3 sm:gap-6 text-xs sm:text-sm font-medium text-slate-300">
              <a href="/niche/d2c-fitness-supplements" className="hover:text-white transition">Niches</a>
              <a href="/compare" className="hover:text-white transition">Compare</a>
              <a href="/tools/bio-grader" className="hover:text-white transition">Bio Grader</a>
              <a href="/tools/safe-zone" className="hidden md:inline hover:text-white transition">Safe-Zone</a>
              <a href="/tools/utm-stripper" className="hidden lg:inline hover:text-white transition">Link Cleaner</a>
              <a
                href="/#pricing"
                className="bg-rose-600 hover:bg-rose-500 text-white font-semibold px-3.5 py-1.5 rounded-lg transition text-xs"
              >
                Pro Pass
              </a>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 w-full">
          {children}
        </main>

        {/* Global Footer */}
        <Footer />
      </body>
    </html>
  );
}
