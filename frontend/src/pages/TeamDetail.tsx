import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api/client';
import { useAsync } from '../hooks/useAsync';
import { AsyncBoundary } from '../components/AsyncBoundary';
import { PlayerCard } from '../components/PlayerCard';
import { EventRow } from '../components/EventRow';
import { StatTable } from '../components/StatTable';
import { FollowButton } from '../components/FollowButton';

export function TeamDetail() {
  const { id = '' } = useParams();

  const team = useAsync(useCallback(() => api.team(id), [id]), [id]);
  const players = useAsync(useCallback(() => api.teamPlayers(id), [id]), [id]);
  const nextEvents = useAsync(useCallback(() => api.teamNextEvents(id), [id]), [id]);
  const pastEvents = useAsync(useCallback(() => api.teamPastEvents(id), [id]), [id]);

  return (
    <div className="space-y-8">
      <AsyncBoundary loading={team.loading} error={team.error}>
        {team.data && (
          <div className="flex flex-wrap items-center gap-4">
            {team.data.badge && (
              <img src={team.data.badge} alt="" className="h-16 w-16 object-contain" />
            )}
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold text-white">{team.data.name}</h1>
              <p className="text-slate-400">
                {team.data.league ?? team.data.sport}
                {team.data.country ? ` · ${team.data.country}` : ''}
              </p>
            </div>
            <FollowButton team={team.data} />
          </div>
        )}
      </AsyncBoundary>

      {team.data?.description && (
        <p className="text-sm text-slate-300 max-w-3xl">{team.data.description}</p>
      )}

      {team.data && team.data.stats.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-white">Club Info</h2>
          <StatTable stats={team.data.stats} />
        </section>
      )}

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-white">Roster</h2>
        <AsyncBoundary
          loading={players.loading}
          error={players.error}
          empty={players.data?.length === 0}
        >
          <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
            {players.data?.map((player) => <PlayerCard key={player.id} player={player} />)}
          </div>
        </AsyncBoundary>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-white">Upcoming Fixtures</h2>
        <AsyncBoundary
          loading={nextEvents.loading}
          error={nextEvents.error}
          empty={nextEvents.data?.length === 0}
        >
          <div className="space-y-2">
            {nextEvents.data?.map((event) => <EventRow key={event.id} event={event} />)}
          </div>
        </AsyncBoundary>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-white">Recent Results</h2>
        <AsyncBoundary
          loading={pastEvents.loading}
          error={pastEvents.error}
          empty={pastEvents.data?.length === 0}
        >
          <div className="space-y-2">
            {pastEvents.data?.map((event) => <EventRow key={event.id} event={event} />)}
          </div>
        </AsyncBoundary>
      </section>
    </div>
  );
}
