import { ArrowUpRight } from 'lucide-react';
import TrackedAffiliateLink from '@/components/TrackedAffiliateLink';

interface ContextualToolCalloutProps {
  label: string;
  headline: string;
  body: string;
  partner: string;
  href: string;
  placement: string;
  ctaText: string;
  username?: string;
}

export default function ContextualToolCallout({
  label,
  headline,
  body,
  partner,
  href,
  placement,
  ctaText,
  username,
}: ContextualToolCalloutProps) {
  return (
    <div className="bg-[#0d0d10] border border-white/[0.12] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="space-y-1">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-zinc-500">
          {label}
        </span>
        <h3 className="text-base font-bold text-zinc-100">{headline}</h3>
        <p className="text-xs text-zinc-400 max-w-2xl leading-relaxed">{body}</p>
      </div>
      <TrackedAffiliateLink
        partner={partner}
        href={href}
        placement={placement}
        username={username}
        className="px-4 py-2.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold uppercase tracking-[0.05em] whitespace-nowrap inline-flex items-center gap-1.5 transition-colors shrink-0"
      >
        {ctaText}
        <ArrowUpRight className="w-4 h-4" />
      </TrackedAffiliateLink>
    </div>
  );
}
