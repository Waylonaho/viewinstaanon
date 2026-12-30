import { NextRequest, NextResponse } from 'next/server';
import { SchemaType } from '@google/generative-ai';
import { generateGeminiJson, GEMINI_CAPACITY_MESSAGE } from '@/lib/gemini';
import { supabaseAdmin } from '@/lib/supabase';
import { hasUsableAiAnalysis } from '@/lib/audit-state';

function computeValuationMetrics(params: {
  posts: any[];
  followersCount: number;
  engagementRate: number;
  niche: string;
}) {
  const { posts, followersCount, engagementRate, niche } = params;
  const recentTwelve = posts.slice(0, 12);
  const videoViews = recentTwelve
    .map((p) => Number(p.views || 0))
    .filter((v) => v > 0)
    .sort((a, b) => a - b);

  let medianViews = 0;
  if (videoViews.length > 0) {
    const mid = Math.floor(videoViews.length / 2);
    medianViews =
      videoViews.length % 2 !== 0
        ? videoViews[mid]
        : Math.round((videoViews[mid - 1] + videoViews[mid]) / 2);
  }

  const lowerNiche = (niche || '').toLowerCase();
  let cpm = 22;
  if (
    lowerNiche.includes('finance') ||
    lowerNiche.includes('saas') ||
    lowerNiche.includes('investing') ||
    lowerNiche.includes('business') ||
    lowerNiche.includes('real estate')
  ) {
    cpm = 38;
  } else if (
    lowerNiche.includes('fitness') ||
    lowerNiche.includes('skincare') ||
    lowerNiche.includes('beauty') ||
    lowerNiche.includes('agency') ||
    lowerNiche.includes('marketing')
  ) {
    cpm = 28;
  }

  const erMultiplier = engagementRate >= 4 ? 1.3 : engagementRate >= 2 ? 1.1 : 0.9;
  const effectiveReach = medianViews > 0 ? medianViews : Math.round(followersCount * 0.14);
  const baseValue = Math.max(150, Math.round(((effectiveReach / 1000) * cpm * erMultiplier) / 50) * 50);

  return {
    median_views_last_12: medianViews,
    est_sponsor_rate_low: Math.round((baseValue * 0.8) / 25) * 25,
    est_sponsor_rate_high: Math.round((baseValue * 1.25) / 25) * 25,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawUsername = (body.username || '').trim().toLowerCase().replace(/^@/, '');
    const forceRefresh = Boolean(body.forceRefresh);

    if (!rawUsername || !/^[a-z0-9._]{1,30}$/.test(rawUsername)) {
      return NextResponse.json({ error: 'Please enter a valid public Instagram handle.' }, { status: 400 });
    }

    // Read the existing row even for a forced refresh. A transient AI failure
    // must never replace an already enriched report with empty AI fields.
    const { data: cached } = await supabaseAdmin
        .from('audits')
        .select('*')
        .eq('username', rawUsername)
        .single();

    // Only complete AI rows are cache hits. Core-only rows remain retryable.
    if (!forceRefresh && cached && hasUsableAiAnalysis(cached) && cached.updated_at) {
        const ageHours = (Date.now() - new Date(cached.updated_at).getTime()) / (1000 * 60 * 60);
        if (ageHours < 168) {
          const valuation = computeValuationMetrics({
            posts: Array.isArray(cached.raw_posts) ? cached.raw_posts : [],
            followersCount: Number(cached.followers_count || 0),
            engagementRate: Number(cached.engagement_rate || 0),
            niche: cached.niche || '',
          });
          return NextResponse.json({ source: 'cache', audit: { ...cached, ...valuation } });
        }
    }

    // 2. Fetch Public Profile + Recent Posts via ScrapeCreators (with 7d cache fallback)
    const scUrl = `https://api.scrapecreators.com/v1/instagram/profile?handle=${encodeURIComponent(rawUsername)}&cache_max_age=7d`;
    const scRes = await fetch(scUrl, {
      headers: { 'x-api-key': process.env.SCRAPECREATORS_API_KEY || '' },
    });

    if (!scRes.ok) {
      return NextResponse.json(
        { error: 'Could not fetch profile. Ensure the account is public and spelled correctly.' },
        { status: 404 }
      );
    }

    const scData = await scRes.json();
    const user = scData?.data?.user || scData?.user || scData;

    if (!user || user.is_private) {
      return NextResponse.json(
        { error: 'This account is private or does not exist. ViewInstaAnon audits public profiles only.' },
        { status: 403 }
      );
    }

    const followersCount = user.edge_followed_by?.count || user.follower_count || 0;
    const followingCount = user.edge_follow?.count || user.following_count || 0;
    const postsCount = user.edge_owner_to_timeline_media?.count || user.media_count || 0;
    const bio = user.biography || '';
    const bioUrl = user.external_url || '';
    const displayName = user.full_name || rawUsername;

    // Normalize recent posts
    const edges = user.edge_owner_to_timeline_media?.edges || [];
    const normalizedPosts = edges.slice(0, 24).map((edge: any) => {
      const node = edge.node || edge;
      const caption = node.edge_media_to_caption?.edges?.[0]?.node?.text || node.caption?.text || '';
      const likes = node.edge_liked_by?.count || node.edge_media_preview_like?.count || node.like_count || 0;
      const comments = node.edge_media_to_comment?.count || node.comment_count || 0;
      const views = node.video_view_count || node.play_count || 0;
      return {
        id: node.id || node.shortcode,
        shortcode: node.shortcode || '',
        is_video: Boolean(node.is_video),
        likes,
        comments,
        views,
        caption: caption.slice(0, 600),
        timestamp: node.taken_at_timestamp || 0,
      };
    });

    // Calculate baseline Engagement Rate & isolate outliers
    const totalInteractions = normalizedPosts.reduce((sum: number, p: any) => sum + p.likes + p.comments, 0);
    const avgInteractions = normalizedPosts.length > 0 ? totalInteractions / normalizedPosts.length : 0;
    const engagementRate = followersCount > 0 ? Number(((avgInteractions / followersCount) * 100).toFixed(2)) : 0;

    // 3. Run Gemini 2.5 Flash Forensic Analysis (Structured JSON Output)
    const generationConfig = {
        responseSchema: {
          type: SchemaType.OBJECT,
          properties: {
            niche: { type: SchemaType.STRING },
            ad_saturation_pct: { type: SchemaType.INTEGER },
            detected_sponsors: {
              type: SchemaType.ARRAY,
              items: {
                type: SchemaType.OBJECT,
                properties: {
                  brand_or_code: { type: SchemaType.STRING },
                  type: { type: SchemaType.STRING },
                  evidence: { type: SchemaType.STRING },
                },
              },
            },
            outlier_breakdowns: {
              type: SchemaType.ARRAY,
              items: {
                type: SchemaType.OBJECT,
                properties: {
                  shortcode: { type: SchemaType.STRING },
                  hook_pattern: { type: SchemaType.STRING },
                  why_it_worked: { type: SchemaType.STRING },
                  stealable_template: { type: SchemaType.STRING },
                },
              },
            },
            funnel_stack: {
              type: SchemaType.OBJECT,
              properties: {
                bio_platform: { type: SchemaType.STRING },
                uses_dm_automation: { type: SchemaType.BOOLEAN },
                dm_keywords: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
                primary_offer: { type: SchemaType.STRING },
              },
            },
          },
          required: ['niche', 'ad_saturation_pct', 'detected_sponsors', 'outlier_breakdowns', 'funnel_stack'],
        },
      };

    const prompt = `Analyze this public Instagram creator/brand profile for a B2B competitive intelligence report.
Handle: @${rawUsername}
Bio: ${bio}
Bio URL: ${bioUrl}
Followers: ${followersCount}
Average Interactions per post: ${Math.round(avgInteractions)}

Recent Posts JSON:
${JSON.stringify(normalizedPosts.slice(0, 15))}

Instructions:
1. Identify the primary B2B/D2C niche.
2. Calculate ad_saturation_pct (0-100) based on sponsored tags (#ad, #partner), discount codes, or affiliate CTAs.
3. Extract all detected_sponsors (tagged brands, promo codes, affiliate links).
4. Pick the top 3 performing posts (highest likes/views relative to average) and provide outlier_breakdowns with hook_pattern, why_it_worked, and a fill-in-the-blank stealable_template.
5. Analyze funnel_stack: identify the link-in-bio platform (e.g., Beacons.ai, Systeme.io, Linktree, Shopify, Custom Domain), whether they use ManyChat-style DM triggers (e.g., "Comment WORD"), list the dm_keywords, and summarize their primary_offer.`;

    const ai = await generateGeminiJson<any>({ prompt, generationConfig });

    if (!ai.ok) {
      // Keep valid AI data intact. For a new account, persist only public core
      // metrics; null AI fields make the row retryable without inventing values.
      const coreRecord = {
        username: rawUsername,
        display_name: displayName,
        niche: null,
        bio,
        bio_url: bioUrl,
        followers_count: followersCount,
        following_count: followingCount,
        posts_count: postsCount,
        engagement_rate: engagementRate,
        ad_saturation_pct: null,
        detected_sponsors: null,
        outlier_posts: null,
        funnel_stack: null,
        raw_posts: normalizedPosts,
        updated_at: new Date().toISOString(),
      };
      if (!cached || !hasUsableAiAnalysis(cached)) {
        await supabaseAdmin.from('audits').upsert(coreRecord, { onConflict: 'username' });
      }
      const fallbackAudit = cached && hasUsableAiAnalysis(cached)
        ? {
            ...cached,
            display_name: displayName,
            bio,
            bio_url: bioUrl,
            followers_count: followersCount,
            following_count: followingCount,
            posts_count: postsCount,
            engagement_rate: engagementRate,
            raw_posts: normalizedPosts,
            updated_at: new Date().toISOString(),
          }
        : coreRecord;
      const fallbackValuation = computeValuationMetrics({
        posts: normalizedPosts,
        followersCount,
        engagementRate,
        niche: cached?.niche || '',
      });
      return NextResponse.json(
        {
          source: 'live-metrics-only',
          ai_unavailable: true,
          ai_message: GEMINI_CAPACITY_MESSAGE,
          audit: { ...fallbackAudit, ...fallbackValuation, ai_unavailable: true },
        },
        { status: 200 }
      );
    }

    const analysis = ai.data;

    // Merge outlier metrics with AI hook breakdowns
    const enrichedOutliers = (analysis.outlier_breakdowns || []).map((item: any) => {
      const matchedPost = normalizedPosts.find((p: any) => p.shortcode === item.shortcode) || normalizedPosts[0] || {};
      const multiplier = avgInteractions > 0
        ? Number((((matchedPost.likes || 0) + (matchedPost.comments || 0)) / avgInteractions).toFixed(1))
        : 1.0;
      return {
        ...item,
        likes: matchedPost.likes || 0,
        comments: matchedPost.comments || 0,
        views: matchedPost.views || 0,
        multiplier: Math.max(multiplier, 1.2),
      };
    });

    const auditRecord = {
      username: rawUsername,
      display_name: displayName,
      niche: analysis.niche || 'Creator & Brand',
      bio,
      bio_url: bioUrl,
      followers_count: followersCount,
      following_count: followingCount,
      posts_count: postsCount,
      engagement_rate: engagementRate,
      ad_saturation_pct: analysis.ad_saturation_pct ?? 0,
      detected_sponsors: analysis.detected_sponsors || [],
      outlier_posts: enrichedOutliers,
      funnel_stack: analysis.funnel_stack || {},
      raw_posts: normalizedPosts,
      updated_at: new Date().toISOString(),
    };

    // 4. Upsert into Supabase (powers pSEO /audit/[username] pages automatically)
    await supabaseAdmin.from('audits').upsert(auditRecord, { onConflict: 'username' });

    const valuation = computeValuationMetrics({
      posts: normalizedPosts,
      followersCount,
      engagementRate,
      niche: auditRecord.niche,
    });

    return NextResponse.json({ source: 'live', audit: { ...auditRecord, ...valuation } });
  } catch {
    console.error('Audit request failed before completion.');
    return NextResponse.json({ error: 'Analysis failed. Please try again in a moment.' }, { status: 500 });
  }
}
