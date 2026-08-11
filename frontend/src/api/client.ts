import type { Sport, League, Team, Player, Event } from '../types/domain';

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`/api${path}`);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `Request failed: ${path}`);
  }
  return (await res.json()) as T;
}

export const api = {
  sports: () => get<Sport[]>('/sports'),
  leaguesBySport: (sport: string) => get<League[]>(`/leagues?sport=${encodeURIComponent(sport)}`),
  league: (id: string) => get<League>(`/leagues/${id}`),
  teamsInLeague: (leagueId: string) => get<Team[]>(`/leagues/${leagueId}/teams`),
  leagueNextEvents: (leagueId: string) => get<Event[]>(`/leagues/${leagueId}/events/next`),
  leaguePastEvents: (leagueId: string) => get<Event[]>(`/leagues/${leagueId}/events/past`),
  searchTeams: (q: string) => get<Team[]>(`/teams/search?q=${encodeURIComponent(q)}`),
  team: (id: string) => get<Team>(`/teams/${id}`),
  teamPlayers: (id: string) => get<Player[]>(`/teams/${id}/players`),
  teamNextEvents: (id: string) => get<Event[]>(`/teams/${id}/events/next`),
  teamPastEvents: (id: string) => get<Event[]>(`/teams/${id}/events/past`),
  searchPlayers: (q: string) => get<Player[]>(`/players/search?q=${encodeURIComponent(q)}`),
  player: (id: string) => get<Player>(`/players/${id}`),
};
