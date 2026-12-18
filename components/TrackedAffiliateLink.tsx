'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

interface TrackedAffiliateLinkProps {
  partner: string;
  href: string;
  placement?: string;
  username?: string;
  className?: string;
  children: ReactNode;
}

export default function TrackedAffiliateLink({
  partner,
  href,
  placement = 'card',
  username,
  className,
  children,
}: TrackedAffiliateLinkProps) {
  const pathname = usePathname();

  function handleClick() {
    const payload = JSON.stringify({
      partner,
      source_path: pathname || '/',
      placement,
      username: username || null,
    });

    if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
      const blob = new Blob([payload], { type: 'application/json' });
      navigator.sendBeacon('/api/affiliate-click', blob);
      return;
    }

    fetch('/api/affiliate-click', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  );
}
