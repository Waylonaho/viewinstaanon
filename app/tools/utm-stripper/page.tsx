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
      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-rose-500 block mb-2">
        Free Link Tool
      </span>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-50 mb-2">
        Instagram &amp; UTM Link Cleaner
      </h1>
      <p className="text-sm text-zinc-400 leading-relaxed mb-8">
        When you copy a link inside Instagram or TikTok, it tacks on tags like{' '}
        <code className="font-mono text-rose-500">?igsh=...</code> that can tie the link back to your account. Paste any URL below to strip those tags right in your browser.
      </p>

      <div className="surface-card p-6 space-y-5">
        <div>
          <label className="font-mono text-[11px] uppercase tracking-[0.06em] text-zinc-400 block mb-1.5">
            Paste Link
          </label>
          <input
            type="url"
            value={rawUrl}
            onChange={(e) => cleanLink(e.target.value)}
            placeholder="https://www.instagram.com/reel/C8xYz123/?igsh=MzRlODBiNWFlZA=="
            className="w-full px-4 py-3 bg-[#09090b] border border-white/[0.14] font-mono text-xs sm:text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-rose-500"
          />
        </div>

        {cleanedUrl && (
          <div className="p-4 bg-[#09090b] border border-emerald-500/40 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-emerald-400">
                Clean Link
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
                className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-[0.05em] flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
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
