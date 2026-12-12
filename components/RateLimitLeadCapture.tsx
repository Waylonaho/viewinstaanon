'use client';

import { useState } from 'react';
import { Clock, CheckCircle2, ArrowRight } from 'lucide-react';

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
    <div className="surface-card border-amber-500/30 rounded-2xl p-6 text-left space-y-4">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
          <Clock className="w-4 h-4" />
        </div>
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-amber-400 block">
            High Lookup Volume • Priority Queue Available
          </span>
          <h3 className="text-base font-bold text-zinc-100 mt-0.5">
            Live Data Fetch Delayed for @{cleanHandle || 'this account'}
          </h3>
          <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
            {reason ||
              'Public upstream endpoints are temporarily throttled. Enter your email below and we will deliver the completed sponsorship, median-view, and hook report as soon as it finishes indexing.'}
          </p>
        </div>
      </div>

      {submittedMsg ? (
        <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex items-center gap-2.5 text-xs text-emerald-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{submittedMsg}</span>
        </div>
      ) : (
        <form onSubmit={handleQueueSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@agency.com"
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#09090b] border border-white/[0.1] text-xs sm:text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-rose-500"
          />
          <button
            type="submit"
            disabled={submitting}
            className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white text-xs sm:text-sm font-semibold whitespace-nowrap transition cursor-pointer"
          >
            {submitting ? 'Queuing...' : 'Email Me This Report'}
          </button>
        </form>
      )}

      {errMsg && <p className="text-xs text-rose-400">{errMsg}</p>}

      <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
        <span>Or inspect an already-indexed sample report immediately:</span>
        <div className="flex items-center gap-3 font-mono">
          <a href="/audit/hubermanlab" className="text-zinc-300 hover:text-rose-400 inline-flex items-center gap-1">
            @hubermanlab <ArrowRight className="w-3 h-3" />
          </a>
          <a href="/audit/hormozi" className="text-zinc-300 hover:text-rose-400 inline-flex items-center gap-1">
            @hormozi <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
