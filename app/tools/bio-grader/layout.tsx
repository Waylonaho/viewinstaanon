import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const TITLE = 'Instagram Bio Grader';
const DESCRIPTION =
  'Paste your bio to get a score, a plain breakdown of what is unclear, and three rewritten options under 150 characters that you can copy right away.';
const URL = 'https://viewinstaanon.com/tools/bio-grader';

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

export default function BioGraderLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
