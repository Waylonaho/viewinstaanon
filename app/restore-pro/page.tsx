'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { KeyRound, CheckCircle2, AlertCircle } from 'lucide-react';

export default function RestoreProPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const res = await fetch('/api/verify-pro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Could not find an active plan for that email.');
        setLoading(false);
        return;
      }

      localStorage.setItem('via_pro_pass', 'true');
      setSuccess(`${data.plan} Pass verified! Opening your dashboard...`);
      setTimeout(() => {
        router.push('/audit/hormozi');
      }, 1200);
    } catch {
      setError('Connection error. Please try again.');
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="surface-card p-6 sm:p-8">
        <div className="w-10 h-10 bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-500 mb-4">
          <KeyRound className="w-5 h-5" />
        </div>

        <h1 className="text-2xl font-bold tracking-[-0.02em] text-zinc-50 mb-2">
          Restore Your Pro Pass
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 mb-6 leading-relaxed">
          Already subscribed on another device? Enter the email you used at Stripe checkout to unlock unlimited reports and PDF exports here.
        </p>

        <form onSubmit={handleVerify} className="space-y-4">
          <div>
            <label className="font-mono text-[11px] uppercase tracking-[0.06em] text-zinc-400 block mb-1.5">
              Stripe Checkout Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full px-4 py-3 bg-[#09090b] border border-white/[0.14] text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-rose-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white font-bold text-xs uppercase tracking-[0.05em] transition-colors cursor-pointer"
          >
            {loading ? 'Checking Stripe...' : 'Verify & Unlock Pro'}
          </button>
        </form>

        {error && (
          <div className="mt-4 p-3 bg-rose-950/30 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mt-4 p-3 bg-emerald-950/30 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{success}</span>
          </div>
        )}
      </div>
    </div>
  );
}
