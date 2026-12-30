export function hasUsableAiAnalysis(audit: any): boolean {
  if (!audit || typeof audit !== 'object') return false;
  return Boolean(
    typeof audit.niche === 'string' &&
      audit.niche.trim() &&
      typeof audit.ad_saturation_pct === 'number' &&
      Array.isArray(audit.detected_sponsors) &&
      Array.isArray(audit.outlier_posts) &&
      audit.funnel_stack &&
      typeof audit.funnel_stack === 'object'
  );
}

export function hasCoreMetrics(audit: any): boolean {
  return Boolean(
    audit &&
      typeof audit === 'object' &&
      Number.isFinite(Number(audit.followers_count)) &&
      Number(audit.followers_count) > 0
  );
}
