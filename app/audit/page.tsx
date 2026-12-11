import { Metadata } from 'next';
import { supabaseAdmin } from '@/lib/supabase';
import { ArrowUpRight } from 'lucide-react';

export const revalidate = 600;

export const metadata: Metadata = {
  title: 'Indexed Instagram Creator & Brand Reports',
  description:
    'Browse public Instagram creator and brand reports covering engagement rate, sponsorship saturation, median Reel views, and bio funnel infrastructure.',
  alternates: { canonical: 'https://viewinstaanon.com/audit' },
};

export default async function AuditDirectoryPage() {
  const { data: reports } = await supabaseAdmin
    .from('audits')
    .select('username, display_name, niche, followers_count, engagement_rate, ad_saturation_pct')
    .gt('followers_count', 0)
    .order('followers_count', { ascending: false })
    .limit(60);

  const list = reports || [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-wider text-rose-400 block mb-2">
            Public Research Index
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] text-zinc-50 mb-3 leading-[1.08]">
            Indexed Instagram Reports
          </h1>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Recently analyzed creator and brand profiles. Search any public handle on the homepage to generate a new report.
          </p>
        </div>

        <a
          href="/"
          className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold whitespace-nowrap transition self-start sm:self-auto"
        >
          Run New Lookup
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map((item) => (
          <a
            key={item.username}
            href={`/audit/${item.username}`}
            className="group surface-card surface-card-hover p-5 rounded-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-mono font-bold text-zinc-100 text-sm group-hover:text-rose-400 transition">
                  @{item.username}
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded bg-white/[0.04] text-zinc-400 border border-white/[0.06] truncate max-w-[140px]">
                  {item.niche || 'Creator'}
                </span>
              </div>
              <p className="text-xs text-zinc-500 truncate mb-4">{item.display_name}</p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-xs">
              <span className="text-zinc-400">
                Audience{' '}
                <strong className="font-mono text-zinc-200">
                  {Number(item.followers_count || 0).toLocaleString()}
                </strong>
              </span>
              <div className="flex items-center gap-3 font-mono">
                <span className="text-emerald-400 font-semibold">{item.engagement_rate}% ER</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-200 transition" />
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
