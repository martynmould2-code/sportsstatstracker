import { useCallback } from 'react';
import { api } from '../api/client';
import { useAsync } from '../hooks/useAsync';
import { SportCard } from '../components/SportCard';
import { AsyncBoundary } from '../components/AsyncBoundary';

export function Home() {
  const { data, loading, error } = useAsync(useCallback(() => api.sports(), []), []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-white">All Sports</h1>
      <p className="text-slate-400">Pick a sport to browse its leagues, teams, and players.</p>
      <AsyncBoundary loading={loading} error={error} empty={data?.length === 0}>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {data?.map((sport) => <SportCard key={sport.id} sport={sport} />)}
        </div>
      </AsyncBoundary>
    </div>
  );
}
