'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const TRACKING_PARAMS = [
  'igsh',
  'igshid',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'fbclid',
  'gclid',
  'ref',
  's',
  't',
];

export default function UtmStripperPage() {
  const [rawUrl, setRawUrl] = useState('');
  const [cleanedUrl, setCleanedUrl] = useState('');
  const [removedParams, setRemovedParams] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  function cleanLink(input: string) {
    setRawUrl(input);
    try {
      const url = new URL(input.trim());
      const stripped: string[] = [];
      TRACKING_PARAMS.forEach((param) => {
        if (url.searchParams.has(param)) {
          stripped.push(param);
          url.searchParams.delete(param);
        }
      });
      setRemovedParams(stripped);
      setCleanedUrl(url.toString());
    } catch {
      setRemovedParams([]);
      setCleanedUrl('');
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <span className="font-mono text-[11px] uppercase tracking-wider text-rose-400 block mb-2">
        URL Hygiene Utility
      </span>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-zinc-50 mb-2">
        Social Share &amp; UTM Parameter Cleaner
      </h1>
      <p className="text-sm text-zinc-400 leading-relaxed mb-8">
        Copying a link inside Instagram or TikTok appends share identifiers like{' '}
        <code className="font-mono text-rose-400">?igsh=...</code> that tie shared URLs back to your account. Paste any link below to strip tracking parameters locally.
      </p>

      <div className="surface-card rounded-2xl p-6 space-y-5">
        <div>
          <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
            Paste Tracked Social URL
          </label>
          <input
            type="url"
            value={rawUrl}
            onChange={(e) => cleanLink(e.target.value)}
            placeholder="https://www.instagram.com/reel/C8xYz123/?igsh=MzRlODBiNWFlZA=="
            className="w-full px-4 py-3 rounded-xl bg-[#09090b] border border-white/[0.1] font-mono text-xs sm:text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-rose-500"
          />
        </div>

        {cleanedUrl && (
          <div className="p-4 rounded-xl bg-emerald-950/25 border border-emerald-500/30 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                Clean Canonical URL
              </span>
              {removedParams.length > 0 && (
                <span className="font-mono text-[11px] text-zinc-400">
                  Removed: {removedParams.join(', ')}
                </span>
              )}
            </div>
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs sm:text-sm font-mono text-zinc-100 break-all">{cleanedUrl}</p>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(cleanedUrl);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
