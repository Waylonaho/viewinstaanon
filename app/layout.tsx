import type { Metadata } from "next";
import Script from "next/script";
import BrandMark from "@/components/BrandMark";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { buildSoftwareAppSchema } from "@/lib/schema";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://viewinstaanon.com"),
  title: {
    default: "ViewInstaAnon — Public Instagram Media Research",
    template: "%s | ViewInstaAnon",
  },
  description:
    "Deep AI check of any public Instagram account: typical Reel views, how often they post ads, the hooks behind their best posts, and where the bio link goes. No Instagram login needed.",
  alternates: { canonical: "https://viewinstaanon.com/" },
  openGraph: {
    title: "ViewInstaAnon — Public Instagram Media Research",
    description:
      "Deep AI check of any public Instagram account: typical Reel views, how often they post ads, the hooks behind their best posts, and where the bio link goes. No Instagram login needed.",
    url: "https://viewinstaanon.com/",
    siteName: "ViewInstaAnon",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ViewInstaAnon — Public Instagram Media Research",
    description:
      "Deep AI check of any public Instagram account: typical Reel views, how often they post ads, the hooks behind their best posts, and where the bio link goes. No Instagram login needed.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#09090b] text-zinc-100 min-h-screen flex flex-col selection:bg-rose-600/30 selection:text-white">
        <JsonLd data={buildSoftwareAppSchema()} />
        <Script id="impact-tracking-script" strategy="beforeInteractive">
          {`(function(i,m,p,a,c,t){c.ire_o=p;c[p]=c[p]||function(){(c[p].a=c[p].a||[]).push(arguments)};t=a.createElement(m);var z=a.getElementsByTagName(m)[0];t.async=1;t.src=i;z.parentNode.insertBefore(t,z)})('https://utt.impactcdn.com/P-A6078345-dc7d-4e4c-b3f1-39ea87b83d491.js','script','impactStat',document,window);impactStat('transformLinks');impactStat('trackImpression');`}
        </Script>

        {/* Global Navigation — Sharp Editorial Hairline Bar */}
        <header className="w-full border-b border-white/[0.12] bg-[#09090b] sticky top-0 z-50 print:hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
            <a href="/" className="flex items-center gap-2.5 group">
              <BrandMark size={24} />
              <div className="flex items-baseline gap-2.5">
                <span
                  className="text-[15px] font-bold tracking-[-0.02em] text-zinc-50 uppercase"
                  style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}
                >
                  ViewInsta<span className="text-rose-600">Anon</span>
                </span>
                <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.08em] uppercase text-zinc-500 border-l border-zinc-800 pl-2.5">
                  Public Index
                </span>
              </div>
            </a>

            <nav className="flex items-center gap-1 sm:gap-5 text-[12px] tracking-[0.01em] text-zinc-400">
              <a
                href="/niche/d2c-fitness-supplements"
                className="px-2 py-1 hover:text-zinc-50 transition-colors"
              >
                Benchmarks
              </a>
              <a
                href="/compare"
                className="px-2 py-1 hover:text-zinc-50 transition-colors"
              >
                Compare
              </a>
              <a
                href="/tools/bio-grader"
                className="px-2 py-1 hover:text-zinc-50 transition-colors"
              >
                Bio Grader
              </a>
              <a
                href="/tools/safe-zone"
                className="hidden md:inline-block px-2 py-1 hover:text-zinc-50 transition-colors"
              >
                Safe-Zone
              </a>
              <a
                href="/tools/utm-stripper"
                className="hidden lg:inline-block px-2 py-1 hover:text-zinc-50 transition-colors"
              >
                Link Cleaner
              </a>
              <div className="h-4 w-px bg-zinc-800 hidden sm:block" />
              <a
                href="/#pricing"
                className="bg-zinc-100 hover:bg-white text-zinc-950 font-bold px-3.5 py-1.5 text-[11px] uppercase tracking-[0.04em] transition-colors"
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
