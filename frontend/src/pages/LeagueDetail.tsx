import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api/client';
import { useAsync } from '../hooks/useAsync';
import { AsyncBoundary } from '../components/AsyncBoundary';
import { TeamCard } from '../components/TeamCard';
import { EventRow } from '../components/EventRow';

export function LeagueDetail() {
  const { id = '' } = useParams();

  const league = useAsync(useCallback(() => api.league(id), [id]), [id]);
  const teams = useAsync(useCallback(() => api.teamsInLeague(id), [id]), [id]);
  const nextEvents = useAsync(useCallback(() => api.leagueNextEvents(id), [id]), [id]);
  const pastEvents = useAsync(useCallback(() => api.leaguePastEvents(id), [id]), [id]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">
          {league.data?.name ?? (league.loading ? 'Loading…' : 'League')}
        </h1>
        {league.data?.country && <p className="text-slate-400">{league.data.country}</p>}
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-white">Teams</h2>
        <AsyncBoundary loading={teams.loading} error={teams.error} empty={teams.data?.length === 0}>
          <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
            {teams.data?.map((team) => <TeamCard key={team.id} team={team} />)}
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
