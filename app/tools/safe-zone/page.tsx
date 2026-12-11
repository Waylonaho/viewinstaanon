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
        <span className="font-mono text-[11px] uppercase tracking-wider text-rose-400 block mb-2">
          9:16 Creative QA Utility
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-zinc-50 mb-2">
          Instagram Reels &amp; Ads Safe-Zone Previewer
        </h1>
        <p className="text-sm text-zinc-400 leading-relaxed">
          Load a 1080 × 1920 image or MP4 locally in your browser to verify opening text hooks and lower-third captions clear Instagram’s native UI controls.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-12">
        <div className="surface-card rounded-2xl p-6 space-y-5">
          <label className="flex flex-col items-center justify-center border border-dashed border-white/[0.16] hover:border-rose-500 rounded-xl p-8 cursor-pointer transition bg-[#09090b]/60">
            <Upload className="w-7 h-7 text-rose-400 mb-2.5" />
            <span className="text-sm font-semibold text-zinc-100">Select 9:16 Image or MP4</span>
            <span className="text-xs text-zinc-500 mt-1">Processed locally in your browser — never uploaded</span>
            <input type="file" accept="image/*,video/*" onChange={handleFile} className="hidden" />
          </label>

          <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#09090b] border border-white/[0.06]">
            <span className="text-xs font-medium text-zinc-300">Show UI Collision Zones</span>
            <button
              type="button"
              onClick={() => setShowOverlay((v) => !v)}
              className={`font-mono text-[11px] px-3 py-1 rounded-md border transition cursor-pointer ${
                showOverlay
                  ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                  : 'bg-white/[0.04] text-zinc-400 border-white/[0.08]'
              }`}
            >
              {showOverlay ? 'Overlay ON' : 'Overlay OFF'}
            </button>
          </div>

          <div className="p-4 rounded-xl bg-[#09090b] border border-white/[0.06] text-xs text-zinc-400 space-y-2">
            <p className="font-semibold text-zinc-200 flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-rose-400" /> 1080 × 1920 Margin Specifications:
            </p>
            <p>• Keep headline text at least <strong className="font-mono text-zinc-200">250px</strong> below top edge.</p>
            <p>• Keep lower captions at least <strong className="font-mono text-zinc-200">420px</strong> above bottom edge.</p>
            <p>• Keep right <strong className="font-mono text-zinc-200">120px</strong> clear of the engagement action column.</p>
          </div>
        </div>

        {/* 9:16 Device Viewport */}
        <div className="mx-auto w-[276px] h-[490px] bg-[#09090b] border-[3px] border-zinc-800 rounded-[2.25rem] relative overflow-hidden shadow-2xl">
          {previewUrl ? (
            isVideo ? (
              <video src={previewUrl} autoPlay loop muted playsInline className="w-full h-full object-cover" />
            ) : (
              <img src={previewUrl} alt="Reel Creative Preview" className="w-full h-full object-cover" />
            )
          ) : (
            <div className="w-full h-full flex items-center justify-center text-xs text-zinc-500 p-8 text-center leading-relaxed">
              Select a vertical image or video file to inspect live UI boundaries
            </div>
          )}

          {showOverlay && (
            <>
              {/* Top Safe-Zone Margin */}
              <div className="absolute top-0 inset-x-0 h-14 bg-rose-600/25 border-b border-rose-500/70 flex items-center justify-between px-4 font-mono text-[10px] font-semibold text-white pointer-events-none">
                <span>Reels</span>
                <span>TOP 250PX</span>
              </div>

              {/* Right Engagement Stack */}
              <div className="absolute right-2.5 bottom-24 w-10 h-44 bg-rose-600/25 border border-rose-500/70 rounded-lg flex flex-col items-center justify-around py-2.5 text-white pointer-events-none">
                <Heart className="w-4 h-4" />
                <MessageCircle className="w-4 h-4" />
                <Send className="w-4 h-4" />
                <MoreHorizontal className="w-4 h-4" />
              </div>

              {/* Bottom Caption & Audio Margin */}
              <div className="absolute bottom-0 inset-x-0 h-24 bg-rose-600/25 border-t border-rose-500/70 p-3.5 flex flex-col justify-end text-[10px] text-white pointer-events-none">
                <span className="font-semibold">@account • Follow</span>
                <span className="font-mono text-[9px] text-rose-100 mt-0.5">BOTTOM 420PX CAPTION ZONE</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Production & Publishing Stack */}
      <div className="surface-card rounded-2xl p-6 space-y-4">
        <div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-rose-400">
            Production &amp; Scheduling Workflow
          </span>
          <h2 className="text-lg font-bold text-zinc-100 mt-0.5">
            Automate Vertical Framing &amp; Reels Publishing
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href={AFFILIATE_LINKS.opusclip}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="p-4 rounded-xl bg-[#09090b] border border-white/[0.07] hover:border-rose-500/40 transition flex items-start justify-between gap-4"
          >
            <div className="space-y-1">
              <span className="text-xs font-bold text-zinc-100 flex items-center gap-1.5">
                <Scissors className="w-4 h-4 text-rose-400" /> OpusClip Video Repurposing
              </span>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Reframe horizontal videos into 9:16 Reels with safe-zone-aligned dynamic captions.
              </p>
            </div>
            <span className="text-xs font-semibold text-rose-400 whitespace-nowrap inline-flex items-center gap-1 shrink-0 mt-1">
              Try Free <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </a>

          <a
            href={AFFILIATE_LINKS.metricool}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="p-4 rounded-xl bg-[#09090b] border border-white/[0.07] hover:border-sky-500/40 transition flex items-start justify-between gap-4"
          >
            <div className="space-y-1">
              <span className="text-xs font-bold text-zinc-100 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-sky-400" /> Metricool Reels Scheduler
              </span>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Schedule Reels during peak audience activity windows and track retention metrics.
              </p>
            </div>
            <span className="text-xs font-semibold text-sky-400 whitespace-nowrap inline-flex items-center gap-1 shrink-0 mt-1">
              Start Free <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
