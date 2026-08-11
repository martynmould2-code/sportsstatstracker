import type { Stat } from '../types/domain';

// Renders any sport's stat bag uniformly — no per-sport branching needed.
export function StatTable({ stats }: { stats: Stat[] }) {
  if (stats.length === 0) return null;
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3">
      {stats.map((s) => (
        <div key={s.label} className="rounded-md border border-slate-800 bg-slate-900 p-3">
          <dt className="text-xs uppercase tracking-wide text-slate-400">{s.label}</dt>
          <dd className="text-sm text-white">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
