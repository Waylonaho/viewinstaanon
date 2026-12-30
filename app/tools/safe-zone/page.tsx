'use client';

import { useState } from 'react';
import {
  Upload,
  Eye,
  Scissors,
  Calendar,
  ArrowUpRight,
  Heart,
  MessageCircle,
  Send,
  MoreHorizontal,
} from 'lucide-react';
import { AFFILIATE_LINKS } from '@/lib/affiliates';
import TrackedAffiliateLink from '@/components/TrackedAffiliateLink';

export default function SafeZonePage() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isVideo, setIsVideo] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsVideo(file.type.startsWith('video/'));
    setPreviewUrl(URL.createObjectURL(file));
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-2xl mb-10">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-rose-500 block mb-2">
          9:16 Video Check
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-50 mb-2">
          Instagram Reels Safe-Zone Checker
        </h1>
        <p className="text-sm text-zinc-400 leading-relaxed">
          Drop in a 1080 × 1920 image or video to make sure Instagram’s buttons and captions won’t cover your text. Everything stays on your device.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-12">
        <div className="surface-card p-6 space-y-5">
          <label className="flex flex-col items-center justify-center border border-dashed border-white/[0.12] hover:border-rose-500 p-8 cursor-pointer transition-colors bg-[#09090b]">
            <Upload className="w-7 h-7 text-rose-500 mb-2.5" />
            <span className="text-sm font-bold text-zinc-100">Pick a 9:16 Image or MP4</span>
            <span className="text-xs text-zinc-500 mt-1">Stays in your browser — never uploaded</span>
            <input type="file" accept="image/*,video/*" onChange={handleFile} className="hidden" />
          </label>

          <div className="flex items-center justify-between px-4 py-3 bg-[#09090b] border border-white/[0.12]">
            <span className="text-xs font-medium text-zinc-300">Show UI Danger Zones</span>
            <button
              type="button"
              onClick={() => setShowOverlay((v) => !v)}
              className={`font-mono text-[11px] uppercase px-3 py-1 border transition-colors cursor-pointer ${
                showOverlay
                  ? 'bg-rose-500/15 text-rose-400 border-rose-500/40'
                  : 'bg-[#0d0d10] text-zinc-400 border-white/[0.12]'
              }`}
            >
              {showOverlay ? 'Overlay ON' : 'Overlay OFF'}
            </button>
          </div>

          <div className="p-4 bg-[#09090b] border border-white/[0.12] text-xs text-zinc-400 space-y-2">
            <p className="font-bold text-zinc-200 flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-rose-500" /> Safe Margins (1080 × 1920):
            </p>
            <p>• Keep top text at least <strong className="font-mono text-zinc-200">250px</strong> from the top.</p>
            <p>• Keep captions at least <strong className="font-mono text-zinc-200">420px</strong> from the bottom.</p>
            <p>• Keep right <strong className="font-mono text-zinc-200">120px</strong> clear of Like &amp; Comment buttons.</p>
          </div>
        </div>

        {/* 9:16 Device Viewport */}
        <div className="mx-auto w-[276px] h-[490px] bg-[#09090b] border-2 border-zinc-700 relative overflow-hidden">
          {previewUrl ? (
            isVideo ? (
              <video src={previewUrl} autoPlay loop muted playsInline className="w-full h-full object-cover" />
            ) : (
              <img src={previewUrl} alt="Reel Preview" className="w-full h-full object-cover" />
            )
          ) : (
            <div className="w-full h-full flex items-center justify-center text-xs text-zinc-500 p-8 text-center leading-relaxed">
              Select a vertical image or video to preview Instagram’s layout
            </div>
          )}

          {showOverlay && (
            <>
              <div className="absolute top-0 inset-x-0 h-14 bg-rose-600/25 border-b border-rose-500 flex items-center justify-between px-4 font-mono text-[10px] font-bold text-white pointer-events-none">
                <span>Reels</span>
                <span>TOP 250PX</span>
              </div>

              <div className="absolute right-2.5 bottom-24 w-10 h-44 bg-rose-600/25 border border-rose-500 flex flex-col items-center justify-around py-2.5 text-white pointer-events-none">
                <Heart className="w-4 h-4" />
                <MessageCircle className="w-4 h-4" />
                <Send className="w-4 h-4" />
                <MoreHorizontal className="w-4 h-4" />
              </div>

              <div className="absolute bottom-0 inset-x-0 h-24 bg-rose-600/25 border-t border-rose-500 p-3.5 flex flex-col justify-end text-[10px] text-white pointer-events-none">
                <span className="font-bold">@account • Follow</span>
                <span className="font-mono text-[9px] text-rose-100 mt-0.5">BOTTOM 420PX CAPTION ZONE</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Helpful Tools */}
      <div className="surface-card p-6 space-y-4">
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-rose-500">
            Related Tools
          </span>
          <h2 className="text-lg font-bold text-zinc-100 mt-0.5">
            Clip &amp; Schedule Your Reels Faster
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/[0.12]">
          <TrackedAffiliateLink
            partner="opusclip"
            href={AFFILIATE_LINKS.opusclip}
            placement="safe_zone_tool"
            className="p-4 bg-[#09090b] hover:bg-[#0d0d10] border-r border-b border-white/[0.12] transition-colors flex items-start justify-between gap-4"
          >
            <div className="space-y-1">
              <span className="text-xs font-bold text-zinc-100 flex items-center gap-1.5">
                <Scissors className="w-4 h-4 text-rose-500" /> OpusClip
              </span>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Auto-crop horizontal videos into 9:16 Reels with clean captions.
              </p>
            </div>
            <span className="font-mono text-[11px] font-bold text-rose-500 whitespace-nowrap inline-flex items-center gap-1 shrink-0 mt-1">
              Try Free <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </TrackedAffiliateLink>

          <TrackedAffiliateLink
            partner="metricool"
            href={AFFILIATE_LINKS.metricool}
            placement="safe_zone_tool"
            className="p-4 bg-[#09090b] hover:bg-[#0d0d10] border-r border-b border-white/[0.12] transition-colors flex items-start justify-between gap-4"
          >
            <div className="space-y-1">
              <span className="text-xs font-bold text-zinc-100 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-sky-400" /> Metricool
              </span>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Schedule Reels for peak times and track views across platforms.
              </p>
            </div>
            <span className="font-mono text-[11px] font-bold text-sky-400 whitespace-nowrap inline-flex items-center gap-1 shrink-0 mt-1">
              Start Free <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </TrackedAffiliateLink>
        </div>
      </div>
    </div>
  );
}
