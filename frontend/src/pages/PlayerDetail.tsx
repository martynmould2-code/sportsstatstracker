import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/client';
import { useAsync } from '../hooks/useAsync';
import { AsyncBoundary } from '../components/AsyncBoundary';
import { StatTable } from '../components/StatTable';

export function PlayerDetail() {
  const { id = '' } = useParams();
  const { data, loading, error } = useAsync(useCallback(() => api.player(id), [id]), [id]);

  return (
    <div className="space-y-6">
      <AsyncBoundary loading={loading} error={error}>
        {data && (
          <>
            <div className="flex flex-wrap items-center gap-4">
              {data.thumbnail && (
                <img src={data.thumbnail} alt="" className="h-24 w-24 rounded-full object-cover" />
              )}
              <div>
                <h1 className="text-2xl font-bold text-white">{data.name}</h1>
                <p className="text-slate-400">
                  {data.position ?? data.sport}
                  {data.team && data.teamId ? (
                    <>
                      {' · '}
                      <Link to={`/teams/${data.teamId}`} className="text-emerald-400 hover:underline">
                        {data.team}
                      </Link>
                    </>
                  ) : (
                    data.team && ` · ${data.team}`
                  )}
                </p>
              </div>
            </div>

            {data.description && (
              <p className="text-sm text-slate-300 max-w-3xl">{data.description}</p>
            )}

            <StatTable stats={data.stats} />
          </>
        )}
      </AsyncBoundary>
    </div>
  );
}
