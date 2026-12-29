import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const TITLE = 'Instagram Reels Safe-Zone Checker';
const DESCRIPTION =
  'Preview a 1080 x 1920 image or video with the Reels interface overlaid, so your text stays clear of buttons, captions, and the top bar. Files never leave your browser.';
const URL = 'https://viewinstaanon.com/tools/safe-zone';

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

export default function SafeZoneLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
