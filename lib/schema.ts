const BASE_URL = 'https://viewinstaanon.com';

export function buildSoftwareAppSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'ViewInstaAnon',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: BASE_URL,
    description:
      'Deep AI check of any public Instagram account without logging in: typical Reel views, view consistency, ad-load share, the hooks behind top posts, and where the bio link goes.',
    offers: [
      {
        '@type': 'Offer',
        name: 'Free Public Lookup',
        price: '0.00',
        priceCurrency: 'USD',
      },
      {
        '@type': 'Offer',
        name: 'Solo Pro Pass',
        price: '19.00',
        priceCurrency: 'USD',
      },
      {
        '@type': 'Offer',
        name: 'Agency White-Label Plan',
        price: '49.00',
        priceCurrency: 'USD',
      },
    ],
  };
}

export function buildAuditProfileSchema(audit: {
  username: string;
  display_name?: string;
  niche?: string;
  followers_count?: number;
  engagement_rate?: number;
  median_views_last_12?: number;
  updated_at?: string;
}) {
  const handle = audit.username.toLowerCase();
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    dateModified: audit.updated_at || new Date().toISOString(),
    url: `${BASE_URL}/audit/${handle}`,
    name: `@${handle} Instagram Report: Engagement, Sponsors & Typical Reel Views`,
    about: {
      '@type': 'Person',
      name: audit.display_name || `@${handle}`,
      alternateName: `@${handle}`,
      sameAs: `https://www.instagram.com/${handle}/`,
      description: `${audit.niche || 'Creator'} profile with ${Number(
        audit.followers_count || 0
      ).toLocaleString()} followers and ${audit.engagement_rate ?? 0}% engagement rate.`,
    },
  };
}

export function buildNicheLeaderboardSchema(
  slug: string,
  title: string,
  handles: string[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: title,
    url: `${BASE_URL}/niche/${slug}`,
    numberOfItems: handles.length,
    itemListElement: handles.slice(0, 25).map((username, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: `@${username}`,
      url: `${BASE_URL}/audit/${username.toLowerCase()}`,
    })),
  };
}
