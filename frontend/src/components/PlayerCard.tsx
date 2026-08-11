import { Link } from 'react-router-dom';
import type { Player } from '../types/domain';

export function PlayerCard({ player }: { player: Player }) {
  return (
    <Link
      to={`/players/${player.id}`}
      className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900 p-3 hover:border-emerald-600 transition-colors"
    >
      {player.thumbnail ? (
        <img src={player.thumbnail} alt="" className="h-10 w-10 rounded-full object-cover" />
      ) : (
        <div className="h-10 w-10 rounded-full bg-slate-800" />
      )}
      <div className="min-w-0">
        <div className="font-medium text-white truncate">{player.name}</div>
        <div className="text-xs text-slate-400 truncate">
          {player.position ?? player.sport}
          {player.team ? ` · ${player.team}` : ''}
        </div>
      </div>
    </Link>
  );
}
