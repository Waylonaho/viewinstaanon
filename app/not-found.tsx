import { ArrowRight } from 'lucide-react';

const QUICK_LINKS = [
  { href: '/', label: 'Look Up an Account' },
  { href: '/compare', label: 'Compare Two Accounts' },
  { href: '/tools/bio-grader', label: 'Bio Grader' },
  { href: '/tools/safe-zone', label: 'Safe-Zone Checker' },
];

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-rose-500 block mb-3">
        404 — Not Cached
      </span>
      <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-zinc-50 mb-4 leading-[1.06]">
        This page or profile isn&apos;t cached yet.
      </h1>
      <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl mb-10">
        The link may be old, or nobody has looked up that account here yet. Try one of these instead —
        every tool below works on public data, with no Instagram login.
      </p>

      <div className="bg-[#0d0d10] border border-white/[0.12] divide-y divide-white/[0.12]">
        {QUICK_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-[#0d0d10] transition-colors group"
          >
            <span>
              <span className="font-mono text-xs text-zinc-500 block">{link.href}</span>
              <span className="text-sm font-bold text-zinc-100 group-hover:text-rose-500 transition-colors">
                {link.label}
              </span>
            </span>
            <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-rose-500 transition-colors shrink-0" />
          </a>
        ))}
      </div>
    </div>
  );
}
