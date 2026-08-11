import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/client';
import { useAsync } from '../hooks/useAsync';
import { AsyncBoundary } from '../components/AsyncBoundary';

export function LeagueList() {
  const { sport = '' } = useParams();
  const { data, loading, error } = useAsync(
    useCallback(() => api.leaguesBySport(sport), [sport]),
    [sport],
  );

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-white">{sport} Leagues</h1>
      <AsyncBoundary loading={loading} error={error} empty={data?.length === 0}>
        <div className="grid gap-2 sm:grid-cols-2">
          {data?.map((league) => (
            <Link
              key={league.id}
              to={`/leagues/${league.id}`}
              className="rounded-lg border border-slate-800 bg-slate-900 p-4 hover:border-emerald-600 transition-colors"
            >
              <div className="font-medium text-white">{league.name}</div>
              {league.country && <div className="text-xs text-slate-400">{league.country}</div>}
            </Link>
          ))}
        </div>
      </AsyncBoundary>
    </div>
  );
}
