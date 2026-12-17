'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function RateLimitLeadCapture({
  username,
  reason,
}: {
  username: string;
  reason?: string;
}) {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState('');
  const [errMsg, setErrMsg] = useState('');

  const cleanHandle = username.trim().replace(/^@/, '').toLowerCase();

  async function handleQueueSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrMsg('');

    try {
      const res = await fetch('/api/waitlist-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, username: cleanHandle }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrMsg(data.error || 'Could not save your request.');
      } else {
        setSubmittedMsg(data.message);
      }
    } catch {
      setErrMsg('Network error while queuing report. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="surface-card border-amber-500/40 p-6 text-left space-y-4">
      <div>
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-amber-400 block mb-1">
          Priority Queue Open
        </span>
        <h3 className="text-base font-bold text-zinc-100">
          Live lookup delayed for @{cleanHandle || 'this account'}
        </h3>
        <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
          {reason ||
            'Public endpoints are temporarily rate-limited. Leave your email and we will send the completed report as soon as indexing finishes.'}
        </p>
      </div>

      {submittedMsg ? (
        <div className="p-3.5 bg-emerald-950/30 border border-emerald-500/30 flex items-center gap-2.5 text-xs text-emerald-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{submittedMsg}</span>
        </div>
      ) : (
        <form onSubmit={handleQueueSubmit} className="flex flex-col sm:flex-row border border-white/[0.16] bg-[#09090b]">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@agency.com"
            className="flex-1 px-3.5 py-2.5 bg-transparent text-xs sm:text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={submitting}
            className="px-5 py-2.5 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white text-xs font-bold uppercase tracking-[0.05em] whitespace-nowrap transition-colors cursor-pointer"
          >
            {submitting ? 'Queuing...' : 'Email Me Report'}
          </button>
        </form>
      )}

      {errMsg && <p className="text-xs text-rose-400">{errMsg}</p>}

      <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
        <span>Or inspect an indexed report now:</span>
        <div className="flex items-center gap-4 font-mono">
          <a href="/audit/hubermanlab" className="text-zinc-300 hover:text-rose-400 underline underline-offset-4">
            @hubermanlab
          </a>
          <a href="/audit/hormozi" className="text-zinc-300 hover:text-rose-400 underline underline-offset-4">
            @hormozi
          </a>
        </div>
      </div>
    </div>
  );
}
