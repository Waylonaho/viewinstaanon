import { timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { SchemaType } from '@google/generative-ai';
import { generateGeminiJson } from '@/lib/gemini';
import { supabaseAdmin } from '@/lib/supabase';

const BATCH_SIZE = 3; // Safe per-run limit to avoid timeouts & rate limits
const STALE_AFTER_DAYS = 7;
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const sent = Buffer.from(req.headers.get('authorization') ?? '');
  const expected = Buffer.from(`Bearer ${secret}`);
  return sent.length === expected.length && timingSafeEqual(sent, expected);
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const cutoffIso = new Date(Date.now() - STALE_AFTER_DAYS * 24 * 60 * 60 * 1000).toISOString();

    // 1. Find the oldest stale profiles in Supabase
    const { data: staleProfiles, error: fetchError } = await supabaseAdmin
      .from('audits')
      .select('username, updated_at')
      .lt('updated_at', cutoffIso)
      .order('updated_at', { ascending: true })
      .limit(BATCH_SIZE);

    if (fetchError) {
      return NextResponse.json({ error: fetchError.message }, { status: 500 });
    }

    if (!staleProfiles || staleProfiles.length === 0) {
      return NextResponse.json({ status: 'ok', refreshed: 0, message: 'All indexed accounts are fresh.' });
    }

    const results: Array<{ username: string; status: string; error?: string }> = [];

    // 2. Refresh each handle sequentially
    for (const row of staleProfiles) {
      const handle = row.username;
      try {
        const scUrl = `https://api.scrapecreators.com/v1/instagram/profile?handle=${encodeURIComponent(handle)}&cache_max_age=7d`;
        const scRes = await fetch(scUrl, {
          headers: { 'x-api-key': process.env.SCRAPECREATORS_API_KEY || '' },
        });

        if (!scRes.ok) {
          results.push({ username: handle, status: 'skipped', error: `ScrapeCreators ${scRes.status}` });
          continue;
        }

        const scData = await scRes.json();
        const user = scData?.data?.user || scData?.user || scData;
        if (!user || user.is_private) {
          results.push({ username: handle, status: 'skipped', error: 'Private or missing' });
          continue;
        }

        const followersCount = user.edge_followed_by?.count || user.follower_count || 0;
        const followingCount = user.edge_follow?.count || user.following_count || 0;
        const postsCount = user.edge_owner_to_timeline_media?.count || user.media_count || 0;
        const bio = user.biography || '';
        const bioUrl = user.external_url || '';
        const displayName = user.full_name || handle;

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

        const totalInteractions = normalizedPosts.reduce((sum: number, p: any) => sum + p.likes + p.comments, 0);
        const avgInteractions = normalizedPosts.length > 0 ? totalInteractions / normalizedPosts.length : 0;
        const engagementRate = followersCount > 0 ? Number(((avgInteractions / followersCount) * 100).toFixed(2)) : 0;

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
Handle: @${handle}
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
5. Analyze funnel_stack: identify the link-in-bio platform, whether they use ManyChat-style DM triggers, list the dm_keywords, and summarize their primary_offer.`;

        const ai = await generateGeminiJson<any>({ prompt, generationConfig });
        if (!ai.ok) {
          // AI at capacity: leave the stored row untouched and retry
          // on the next cron run instead of overwriting good data.
          results.push({ username: handle, status: 'skipped', error: 'AI at capacity' });
          continue;
        }
        const analysis = ai.data;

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

        await supabaseAdmin.from('audits').upsert(
          {
            username: handle,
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
          },
          { onConflict: 'username' }
        );

        results.push({ username: handle, status: 'refreshed' });
      } catch (innerErr: any) {
        results.push({ username: handle, status: 'error', error: innerErr?.message || 'Unknown error' });
      }
    }

    return NextResponse.json({
      status: 'ok',
      refreshed: results.filter((r) => r.status === 'refreshed').length,
      results,
    });
  } catch (err: any) {
    console.error('Cron Enrich Error:', err);
    return NextResponse.json({ error: 'Batch enrichment failed.' }, { status: 500 });
  }
}
