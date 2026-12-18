'use client';

import { useState } from 'react';
import { ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function OptOutPage() {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [doneMessage, setDoneMessage] = useState('');

  async function handleRemove(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setDoneMessage('');
    try {
      const res = await fetch('/api/opt-out', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username }),
      });
      const data = await res.json();
      setDoneMessage(data.message || data.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-rose-500 mb-2">
        <ShieldAlert className="w-4 h-4" /> Public Data Removal
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-50 mb-3">
        Remove Your Profile
      </h1>
      <p className="text-sm text-zinc-400 mb-8 leading-relaxed">
        ViewInstaAnon only pulls publicly available creator and brand info. If you own a public Instagram account and want your cached report deleted from our site, enter your handle below.
      </p>

      <form onSubmit={handleRemove} className="surface-card p-6 space-y-4">
        <div>
          <label className="font-mono text-[11px] uppercase tracking-[0.06em] text-zinc-400 block mb-1.5">
            Instagram Handle to Remove
          </label>
          <input
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="@yourusername"
            className="w-full px-4 py-3 bg-[#09090b] border border-white/[0.14] text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-rose-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white font-bold text-xs uppercase tracking-[0.05em] transition-colors cursor-pointer"
        >
          {loading ? 'Removing...' : 'Remove Profile From Site'}
        </button>

        {doneMessage && (
          <div className="p-3.5 bg-emerald-950/30 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{doneMessage}</span>
          </div>
        )}
      </form>
    </div>
  );
}
