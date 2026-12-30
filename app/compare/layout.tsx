import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const TITLE = 'Compare Two Instagram Accounts';
const DESCRIPTION =
  'Put any two public Instagram accounts side by side after a deep AI check of both: typical Reel views, engagement consistency, rough post prices, ad-load share, and bio-link setup. Free, no Instagram login needed.';
const URL = 'https://viewinstaanon.com/compare';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: 'ViewInstaAnon',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function CompareLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
