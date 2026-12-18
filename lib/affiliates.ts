export interface AffiliateRecommendation {
  partnerKey: keyof typeof AFFILIATE_LINKS;
  partnerName: string;
  badge: string;
  headline: string;
  description: string;
  ctaText: string;
  url: string;
}

export const AFFILIATE_LINKS = {
  metricool: 'https://i.mtr.cool/viewinstaanon',
  hypeauditor: 'https://hypeauditor.com/?source=vviewinstaanon',
  beehiiv: 'https://www.beehiiv.com/?via=waylon-aho',
  opusclip: 'https://opus.pro/?via=waylon',
  systemeio: 'https://systeme.io/?sa=sa02874346577ecdf7d2ebeec92b6f306457f0e666',
  beacons: 'https://beacons.ai/signup?c=viewinstaanon',
  // Pending PartnerStack approvals (currently routed to active fallbacks):
  manychat: 'https://systeme.io/?sa=sa02874346577ecdf7d2ebeec92b6f306457f0e666',
  latersocial: 'https://i.mtr.cool/viewinstaanon',
};

export function getDynamicAffiliateRecommendation(audit: {
  niche?: string;
  followers_count?: number;
  engagement_rate?: number;
  ad_saturation_pct?: number;
  outlier_posts?: any[];
  funnel_stack?: {
    bio_platform?: string;
    primary_offer?: string;
    uses_dm_automation?: boolean;
  };
}): AffiliateRecommendation {
  const niche = (audit.niche || '').toLowerCase();
  const followers = Number(audit.followers_count || 0);
  const adPct = Number(audit.ad_saturation_pct || 0);
  const er = Number(audit.engagement_rate || 0);
  const outliers = Array.isArray(audit.outlier_posts) ? audit.outlier_posts : [];
  const bioPlatform = (audit.funnel_stack?.bio_platform || '').toLowerCase();
  const primaryOffer = (audit.funnel_stack?.primary_offer || '').toLowerCase();

  // 1. High-follower brand/creator vetting or heavy ad load -> HypeAuditor
  if (followers >= 100000 || adPct >= 20) {
    return {
      partnerKey: 'hypeauditor',
      partnerName: 'HypeAuditor',
      badge: 'Audience Fraud & Vetting',
      headline: 'Check fake followers before paying for a sponsored post',
      description:
        'For bigger accounts or heavy ad feeds, double-check real audience demographics and fake-follower scores on HypeAuditor before signing a deal.',
      ctaText: 'Check on HypeAuditor',
      url: AFFILIATE_LINKS.hypeauditor,
    };
  }

  // 2. Coaches, courses, fitness, skincare, or digital product funnels -> Systeme.io
  if (
    primaryOffer.includes('course') ||
    primaryOffer.includes('coaching') ||
    primaryOffer.includes('funnel') ||
    niche.includes('fitness') ||
    niche.includes('skincare') ||
    niche.includes('coaching')
  ) {
    return {
      partnerKey: 'systemeio',
      partnerName: 'Systeme.io',
      badge: 'Funnels & Courses',
      headline: 'Put your funnel, course, and emails in one free tool',
      description:
        'Skip paying for four separate link tools. Build your landing page, sell downloads, and run automated emails inside Systeme.io.',
      ctaText: 'Build Free on Systeme.io',
      url: AFFILIATE_LINKS.systemeio,
    };
  }

  // 3. Finance, B2B SaaS, or Creator Economy educators -> Beehiiv
  if (
    niche.includes('finance') ||
    niche.includes('saas') ||
    niche.includes('educator') ||
    niche.includes('investing') ||
    niche.includes('business')
  ) {
    return {
      partnerKey: 'beehiiv',
      partnerName: 'Beehiiv',
      badge: 'Newsletter Setup',
      headline: 'Move Instagram followers onto an email list you own',
      description:
        'Accounts in this category earn more when they pull viewers off the feed and into a simple weekly newsletter with built-in sponsors.',
      ctaText: 'Start Free on Beehiiv',
      url: AFFILIATE_LINKS.beehiiv,
    };
  }

  // 4. Weak or missing link-in-bio storefront -> Beacons.ai
  if (
    !bioPlatform ||
    bioPlatform.includes('none') ||
    bioPlatform.includes('direct') ||
    bioPlatform.includes('linktr.ee')
  ) {
    return {
      partnerKey: 'beacons',
      partnerName: 'Beacons.ai',
      badge: 'Bio Store & Media Kit',
      headline: 'Turn your bio link into a simple mobile shop',
      description:
        'Add an auto-updating media kit for sponsors, sell digital products, and stop losing mobile clicks on a plain link list.',
      ctaText: 'Get Free Beacons Store',
      url: AFFILIATE_LINKS.beacons,
    };
  }

  // 5. Strong viral Reel outliers or high engagement -> OpusClip
  if (outliers.length >= 2 || er >= 2.5) {
    return {
      partnerKey: 'opusclip',
      partnerName: 'OpusClip',
      badge: 'Video Clipping',
      headline: 'Turn long videos into vertical Reels in one click',
      description:
        'This account gets most of its reach from short clips. Use OpusClip to auto-cut, caption, and post more Reels without hours of editing.',
      ctaText: 'Try OpusClip Free',
      url: AFFILIATE_LINKS.opusclip,
    };
  }

  // 6. Default growth, scheduling & competitor reporting -> Metricool
  return {
    partnerKey: 'metricool',
    partnerName: 'Metricool',
    badge: 'Scheduling & Reports',
    headline: 'Schedule Reels and track competitors in one place',
    description:
      'Plan Instagram posts for when your audience is online and pull clean reports across channels on Metricool’s free plan.',
    ctaText: 'Start Free With Metricool',
    url: AFFILIATE_LINKS.metricool,
  };
}
