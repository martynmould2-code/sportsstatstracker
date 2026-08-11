import { Link } from 'react-router-dom';
import type { Sport } from '../types/domain';

export function SportCard({ sport }: { sport: Sport }) {
  return (
    <Link
      to={`/sports/${encodeURIComponent(sport.name)}/leagues`}
      className="flex flex-col gap-2 rounded-lg border border-slate-800 bg-slate-900 p-4 hover:border-emerald-600 transition-colors"
    >
      {sport.thumbnail && (
        <img src={sport.thumbnail} alt="" className="h-10 w-10 object-contain" />
      )}
      <span className="font-semibold text-white">{sport.name}</span>
      {sport.format && <span className="text-xs text-slate-400">{sport.format}</span>}
    </Link>
  );
}
