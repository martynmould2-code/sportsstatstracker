import { Link } from 'react-router-dom';
import type { Team } from '../types/domain';

export function TeamCard({ team }: { team: Team }) {
  return (
    <Link
      to={`/teams/${team.id}`}
      className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900 p-3 hover:border-emerald-600 transition-colors"
    >
      {team.badge ? (
        <img src={team.badge} alt="" className="h-10 w-10 object-contain" />
      ) : (
        <div className="h-10 w-10 rounded-full bg-slate-800" />
      )}
      <div className="min-w-0">
        <div className="font-medium text-white truncate">{team.name}</div>
        <div className="text-xs text-slate-400 truncate">{team.league ?? team.sport}</div>
      </div>
    </Link>
  );
}
