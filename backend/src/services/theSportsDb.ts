import { cached } from './cache.js';
import type { Sport, League, Team, Player, Event, Stat } from '../types/domain.js';

// Free test key by default (rate-limited, some endpoints Patreon-only). Swap in a
// paid key via env var without touching any calling code.
const API_KEY = process.env.SPORTSDB_API_KEY ?? '3';
const BASE_URL = `https://www.thesportsdb.com/api/v1/json/${API_KEY}`;

class UpstreamError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = 'UpstreamError';
  }
}

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) {
    throw new UpstreamError(`TheSportsDB request failed: ${path}`, res.status);
  }
  return (await res.json()) as T;
}

function compact(stats: Array<Stat | null>): Stat[] {
  return stats.filter((s): s is Stat => s !== null);
}

function stat(label: string, value: string | null | undefined): Stat | null {
  if (value === null || value === undefined || value === '') return null;
  return { label, value };
}

// ---- Raw TheSportsDB shapes (only the fields we use) ----

interface RawSport {
  idSport: string;
  strSport: string;
  strFormat: string | null;
  strSportThumb: string | null;
  strSportDescription: string | null;
}

interface RawLeague {
  idLeague: string;
  strLeague: string;
  strSport: string;
  strLeagueAlternate: string | null;
  strCountry?: string | null;
  strBadge?: string | null;
}

interface RawTeam {
  idTeam: string;
  strTeam: string;
  strTeamShort: string | null;
  strSport: string;
  idLeague: string | null;
  strLeague: string | null;
  strCountry: string | null;
  strTeamBadge: string | null;
  strTeamLogo: string | null;
  strStadium: string | null;
  strWebsite: string | null;
  strDescriptionEN: string | null;
  intFormedYear: string | null;
  strStadiumLocation?: string | null;
  strStadiumCapacity?: string | null;
}

interface RawPlayer {
  idPlayer: string;
  strPlayer: string;
  idTeam: string | null;
  strTeam: string | null;
  strSport: string;
  strNationality: string | null;
  strPosition: string | null;
  strThumb: string | null;
  strDescriptionEN: string | null;
  dateBorn: string | null;
  strBirthLocation: string | null;
  strHeight: string | null;
  strWeight: string | null;
  strNumber: string | null;
}

interface RawEvent {
  idEvent: string;
  strEvent: string;
  strSport: string | null;
  idLeague: string | null;
  strLeague: string | null;
  strSeason: string | null;
  dateEvent: string | null;
  strTime: string | null;
  strStatus: string | null;
  strVenue: string | null;
  strThumb: string | null;
  strHomeTeam: string | null;
  strAwayTeam: string | null;
  idHomeTeam: string | null;
  idAwayTeam: string | null;
  intHomeScore: string | null;
  intAwayScore: string | null;
}

// ---- Mappers: raw API shape -> generic domain model ----

function mapSport(raw: RawSport): Sport {
  return {
    id: raw.idSport,
    name: raw.strSport,
    format: raw.strFormat ?? null,
    thumbnail: raw.strSportThumb ?? null,
    description: raw.strSportDescription ?? null,
  };
}

function mapLeague(raw: RawLeague): League {
  return {
    id: raw.idLeague,
    name: raw.strLeague,
    sport: raw.strSport,
    alternateName: raw.strLeagueAlternate ?? null,
    country: raw.strCountry ?? null,
    badge: raw.strBadge ?? null,
  };
}

function mapTeam(raw: RawTeam): Team {
  return {
    id: raw.idTeam,
    name: raw.strTeam,
    shortName: raw.strTeamShort ?? null,
    sport: raw.strSport,
    leagueId: raw.idLeague ?? null,
    league: raw.strLeague ?? null,
    country: raw.strCountry ?? null,
    badge: raw.strTeamBadge ?? null,
    logo: raw.strTeamLogo ?? null,
    stadium: raw.strStadium ?? null,
    website: raw.strWebsite ?? null,
    description: raw.strDescriptionEN ?? null,
    stats: compact([
      stat('Founded', raw.intFormedYear),
      stat('Country', raw.strCountry),
      stat('Stadium', raw.strStadium),
      stat('Stadium location', raw.strStadiumLocation),
      stat('Stadium capacity', raw.strStadiumCapacity),
    ]),
  };
}

function mapPlayer(raw: RawPlayer): Player {
  return {
    id: raw.idPlayer,
    name: raw.strPlayer,
    teamId: raw.idTeam ?? null,
    team: raw.strTeam ?? null,
    sport: raw.strSport,
    nationality: raw.strNationality ?? null,
    position: raw.strPosition ?? null,
    thumbnail: raw.strThumb ?? null,
    description: raw.strDescriptionEN ?? null,
    stats: compact([
      stat('Position', raw.strPosition),
      stat('Number', raw.strNumber),
      stat('Nationality', raw.strNationality),
      stat('Born', raw.dateBorn),
      stat('Birthplace', raw.strBirthLocation),
      stat('Height', raw.strHeight),
      stat('Weight', raw.strWeight),
    ]),
  };
}

function mapEvent(raw: RawEvent): Event {
  return {
    id: raw.idEvent,
    name: raw.strEvent,
    sport: raw.strSport ?? '',
    leagueId: raw.idLeague ?? null,
    league: raw.strLeague ?? null,
    season: raw.strSeason ?? null,
    date: raw.dateEvent ?? null,
    time: raw.strTime ?? null,
    status: raw.strStatus ?? null,
    venue: raw.strVenue ?? null,
    thumbnail: raw.strThumb ?? null,
    homeTeam: raw.strHomeTeam ?? null,
    awayTeam: raw.strAwayTeam ?? null,
    homeTeamId: raw.idHomeTeam ?? null,
    awayTeamId: raw.idAwayTeam ?? null,
    homeScore: raw.intHomeScore !== null && raw.intHomeScore !== undefined ? Number(raw.intHomeScore) : null,
    awayScore: raw.intAwayScore !== null && raw.intAwayScore !== undefined ? Number(raw.intAwayScore) : null,
  };
}

// ---- Public API ----

export async function getAllSports(): Promise<Sport[]> {
  return cached('sports:all', async () => {
    const data = await fetchJson<{ sports: RawSport[] | null }>('/all_sports.php');
    return (data.sports ?? []).map(mapSport);
  });
}

export async function getLeaguesBySport(sport: string): Promise<League[]> {
  return cached(`leagues:sport:${sport}`, async () => {
    const data = await fetchJson<{ countries: RawLeague[] | null }>(
      `/search_all_leagues.php?s=${encodeURIComponent(sport)}`,
    );
    return (data.countries ?? []).map(mapLeague);
  });
}

export async function getLeague(id: string): Promise<League | null> {
  return cached(`league:${id}`, async () => {
    const data = await fetchJson<{ leagues: RawLeague[] | null }>(
      `/lookupleague.php?id=${encodeURIComponent(id)}`,
    );
    const raw = data.leagues?.[0];
    return raw ? mapLeague(raw) : null;
  });
}

export async function getTeamsInLeague(leagueId: string): Promise<Team[]> {
  return cached(`teams:league:${leagueId}`, async () => {
    const data = await fetchJson<{ teams: RawTeam[] | null }>(
      `/lookup_all_teams.php?id=${encodeURIComponent(leagueId)}`,
    );
    return (data.teams ?? []).map(mapTeam);
  });
}

export async function searchTeams(query: string): Promise<Team[]> {
  return cached(`teams:search:${query}`, async () => {
    const data = await fetchJson<{ teams: RawTeam[] | null }>(
      `/searchteams.php?t=${encodeURIComponent(query)}`,
    );
    return (data.teams ?? []).map(mapTeam);
  }, 60 * 1000);
}

export async function getTeam(id: string): Promise<Team | null> {
  return cached(`team:${id}`, async () => {
    const data = await fetchJson<{ teams: RawTeam[] | null }>(
      `/lookupteam.php?id=${encodeURIComponent(id)}`,
    );
    const raw = data.teams?.[0];
    return raw ? mapTeam(raw) : null;
  });
}

export async function getPlayersInTeam(teamId: string): Promise<Player[]> {
  return cached(`players:team:${teamId}`, async () => {
    const data = await fetchJson<{ player: RawPlayer[] | null }>(
      `/lookup_all_players.php?id=${encodeURIComponent(teamId)}`,
    );
    return (data.player ?? []).map(mapPlayer);
  });
}

export async function searchPlayers(query: string): Promise<Player[]> {
  return cached(`players:search:${query}`, async () => {
    const data = await fetchJson<{ player: RawPlayer[] | null }>(
      `/searchplayers.php?p=${encodeURIComponent(query)}`,
    );
    return (data.player ?? []).map(mapPlayer);
  }, 60 * 1000);
}

export async function getPlayer(id: string): Promise<Player | null> {
  return cached(`player:${id}`, async () => {
    const data = await fetchJson<{ players: RawPlayer[] | null }>(
      `/lookupplayer.php?id=${encodeURIComponent(id)}`,
    );
    const raw = data.players?.[0];
    return raw ? mapPlayer(raw) : null;
  });
}

export async function getNextEventsForLeague(leagueId: string): Promise<Event[]> {
  return cached(`events:next:league:${leagueId}`, async () => {
    const data = await fetchJson<{ events: RawEvent[] | null }>(
      `/eventsnextleague.php?id=${encodeURIComponent(leagueId)}`,
    );
    return (data.events ?? []).map(mapEvent);
  }, 60 * 1000);
}

export async function getPastEventsForLeague(leagueId: string): Promise<Event[]> {
  return cached(`events:past:league:${leagueId}`, async () => {
    const data = await fetchJson<{ events: RawEvent[] | null }>(
      `/eventspastleague.php?id=${encodeURIComponent(leagueId)}`,
    );
    return (data.events ?? []).map(mapEvent);
  }, 60 * 1000);
}

export async function getNextEventsForTeam(teamId: string): Promise<Event[]> {
  return cached(`events:next:team:${teamId}`, async () => {
    const data = await fetchJson<{ events: RawEvent[] | null }>(
      `/eventsnext.php?id=${encodeURIComponent(teamId)}`,
    );
    return (data.events ?? []).map(mapEvent);
  }, 60 * 1000);
}

export async function getPastEventsForTeam(teamId: string): Promise<Event[]> {
  return cached(`events:past:team:${teamId}`, async () => {
    const data = await fetchJson<{ results: RawEvent[] | null }>(
      `/eventslast.php?id=${encodeURIComponent(teamId)}`,
    );
    return (data.results ?? []).map(mapEvent);
  }, 60 * 1000);
}

export async function getLiveScores(sport: string): Promise<Event[]> {
  return cached(`events:live:${sport}`, async () => {
    try {
      const data = await fetchJson<{ events: RawEvent[] | null }>(
        `/livescore.php?s=${encodeURIComponent(sport)}`,
      );
      return (data.events ?? []).map(mapEvent);
    } catch (err) {
      // Live scores are Patreon-tier on TheSportsDB free key; degrade gracefully.
      if (err instanceof UpstreamError) return [];
      throw err;
    }
  }, 30 * 1000);
}
