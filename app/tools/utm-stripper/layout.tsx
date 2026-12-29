import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const TITLE = 'Instagram & UTM Link Cleaner';
const DESCRIPTION =
  'Paste a link copied from Instagram or TikTok to strip igsh, utm, fbclid, and other tracking tags right in your browser. Nothing is uploaded.';
const URL = 'https://viewinstaanon.com/tools/utm-stripper';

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

export default function UtmStripperLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
