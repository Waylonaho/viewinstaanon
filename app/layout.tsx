import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import BrandMark from "@/components/BrandMark";
import Footer from "@/components/Footer";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "ViewInstaAnon — Instagram Creator & Competitor Intelligence",
    template: "%s | ViewInstaAnon",
  },
  description:
    "Audit public Instagram creator sponsorships, median Reel reach, and link-in-bio conversion funnels without connecting a social account.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${sans.variable} ${mono.variable}`}>
      <body className="font-sans bg-[#09090b] text-zinc-100 min-h-screen flex flex-col antialiased selection:bg-rose-500/25 selection:text-rose-200">
        <Script id="impact-tracking-script" strategy="beforeInteractive">
          {`(function(i,m,p,a,c,t){c.ire_o=p;c[p]=c[p]||function(){(c[p].a=c[p].a||[]).push(arguments)};t=a.createElement(m);var z=a.getElementsByTagName(m)[0];t.async=1;t.src=i;z.parentNode.insertBefore(t,z)})('https://utt.impactcdn.com/P-A6078345-dc7d-4e4c-b3f1-39ea87b83d491.js','script','impactStat',document,window);impactStat('transformLinks');impactStat('trackImpression');`}
        </Script>

        {/* Global Navigation */}
        <header className="w-full border-b border-white/[0.07] bg-[#09090b]/85 backdrop-blur-xl sticky top-0 z-50 print:hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <a href="/" className="flex items-center gap-2.5 group">
              <BrandMark size={28} />
              <div className="flex items-baseline gap-2">
                <span className="text-[17px] font-bold tracking-[-0.03em] text-zinc-50 group-hover:text-white transition">
                  ViewInsta<span className="text-rose-500">Anon</span>
                </span>
                <span className="hidden sm:inline-block font-mono text-[10px] tracking-wider uppercase text-zinc-500 border-l border-zinc-800 pl-2">
                  Research
                </span>
              </div>
            </a>

            <nav className="flex items-center gap-1 sm:gap-2 text-xs sm:text-[13px] font-medium text-zinc-400">
              <a
                href="/niche/d2c-fitness-supplements"
                className="px-2.5 py-1.5 rounded-lg hover:text-zinc-100 hover:bg-white/[0.04] transition"
              >
                Benchmarks
              </a>
              <a
                href="/compare"
                className="px-2.5 py-1.5 rounded-lg hover:text-zinc-100 hover:bg-white/[0.04] transition"
              >
                Compare
              </a>
              <a
                href="/tools/bio-grader"
                className="px-2.5 py-1.5 rounded-lg hover:text-zinc-100 hover:bg-white/[0.04] transition"
              >
                Bio Grader
              </a>
              <a
                href="/tools/safe-zone"
                className="hidden md:inline-flex px-2.5 py-1.5 rounded-lg hover:text-zinc-100 hover:bg-white/[0.04] transition"
              >
                Safe-Zone
              </a>
              <a
                href="/tools/utm-stripper"
                className="hidden lg:inline-flex px-2.5 py-1.5 rounded-lg hover:text-zinc-100 hover:bg-white/[0.04] transition"
              >
                Link Cleaner
              </a>
              <div className="h-4 w-px bg-zinc-800 mx-1 hidden sm:block" />
              <a
                href="/#pricing"
                className="bg-zinc-100 hover:bg-white text-zinc-950 font-semibold px-3.5 py-1.5 rounded-lg transition text-xs shadow-sm"
              >
                Pro Access
              </a>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 w-full">{children}</main>

        {/* Global Footer */}
        <Footer />
      </body>
    </html>
  );
}
