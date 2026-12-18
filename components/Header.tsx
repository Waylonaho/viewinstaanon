'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import BrandMark from '@/components/BrandMark';

const NAV_LINKS = [
  { href: '/niche/d2c-fitness-supplements', label: 'Benchmarks' },
  { href: '/compare', label: 'Compare' },
  { href: '/tools/bio-grader', label: 'Bio Grader' },
  { href: '/tools/safe-zone', label: 'Safe-Zone' },
  { href: '/tools/utm-stripper', label: 'Link Cleaner' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full border-b border-white/[0.09] bg-[#09090b] sticky top-0 z-50 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-2.5">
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

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-5 text-[12px] text-zinc-400">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-zinc-50 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="h-4 w-px bg-zinc-800" />
          <a
            href="/#pricing"
            className="bg-zinc-100 hover:bg-white text-zinc-950 font-bold px-3.5 py-1.5 text-[11px] uppercase tracking-[0.04em] transition-colors"
          >
            Pro Access
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="md:hidden p-2 text-zinc-300 hover:text-white border border-white/[0.12] cursor-pointer"
        >
          {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden border-t border-white/[0.09] bg-[#09090b] px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-sm text-zinc-300 hover:text-white border-b border-white/[0.06]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/#pricing"
            onClick={() => setOpen(false)}
            className="block mt-3 py-2.5 text-center bg-zinc-100 text-zinc-950 font-bold text-xs uppercase tracking-[0.05em]"
          >
            Pro Access
          </a>
        </div>
      )}
    </header>
  );
}
