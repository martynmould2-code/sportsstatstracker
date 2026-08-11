import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { useAsync } from '../hooks/useAsync';
import { useFollowedTeams, type FollowedTeam } from '../hooks/useFollowedTeams';
import { AsyncBoundary } from '../components/AsyncBoundary';
import { EventRow } from '../components/EventRow';

function FollowedTeamCard({ team }: { team: FollowedTeam }) {
  const { unfollow } = useFollowedTeams();
  const next = useAsync(useCallback(() => api.teamNextEvents(team.id), [team.id]), [team.id]);
  const past = useAsync(useCallback(() => api.teamPastEvents(team.id), [team.id]), [team.id]);

  return (
    <div className="space-y-3 rounded-lg border border-slate-800 bg-slate-900 p-4">
      <div className="flex items-center justify-between gap-3">
        <Link to={`/teams/${team.id}`} className="flex items-center gap-3 min-w-0">
          {team.badge ? (
            <img src={team.badge} alt="" className="h-10 w-10 object-contain" />
          ) : (
            <div className="h-10 w-10 rounded-full bg-slate-800" />
          )}
          <div className="min-w-0">
            <div className="font-medium text-white truncate">{team.name}</div>
            <div className="text-xs text-slate-400">{team.sport}</div>
          </div>
        </Link>
        <button
          onClick={() => unfollow(team.id)}
          className="shrink-0 text-xs text-slate-400 hover:text-red-400"
        >
          Unfollow
        </button>
      </div>

      <AsyncBoundary loading={next.loading} error={next.error} empty={next.data?.length === 0}>
        <div className="space-y-2">
          {next.data?.slice(0, 3).map((event) => <EventRow key={event.id} event={event} />)}
        </div>
      </AsyncBoundary>
      <AsyncBoundary loading={past.loading} error={past.error} empty={past.data?.length === 0}>
        <div className="space-y-2">
          {past.data?.slice(0, 3).map((event) => <EventRow key={event.id} event={event} />)}
        </div>
      </AsyncBoundary>
    </div>
  );
}

export function MyTeams() {
  const { followed } = useFollowedTeams();

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-white">My Teams</h1>
      {followed.length === 0 ? (
        <p className="text-slate-400">
          You're not following any teams yet. Find a team and hit "Follow" to see their upcoming
          fixtures and recent results here.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {followed.map((team) => <FollowedTeamCard key={team.id} team={team} />)}
        </div>
      )}
    </div>
  );
}
