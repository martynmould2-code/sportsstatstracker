// Generic domain model shared by every sport. Individual sports never get their own
// types — sport-specific facts (height, stadium, formed year, ...) live in the
// `stats` bag so the frontend can render any sport without a switch statement.

export interface Stat {
  label: string;
  value: string | number;
}

export interface Sport {
  id: string;
  name: string;
  format: string | null;
  thumbnail: string | null;
  description: string | null;
}

export interface League {
  id: string;
  name: string;
  sport: string;
  alternateName: string | null;
  country: string | null;
  badge: string | null;
}

export interface Team {
  id: string;
  name: string;
  shortName: string | null;
  sport: string;
  leagueId: string | null;
  league: string | null;
  country: string | null;
  badge: string | null;
  logo: string | null;
  stadium: string | null;
  website: string | null;
  description: string | null;
  stats: Stat[];
}

export interface Player {
  id: string;
  name: string;
  teamId: string | null;
  team: string | null;
  sport: string;
  nationality: string | null;
  position: string | null;
  thumbnail: string | null;
  description: string | null;
  stats: Stat[];
}

export interface Event {
  id: string;
  name: string;
  sport: string;
  leagueId: string | null;
  league: string | null;
  season: string | null;
  date: string | null;
  time: string | null;
  status: string | null;
  venue: string | null;
  thumbnail: string | null;
  homeTeam: string | null;
  awayTeam: string | null;
  homeTeamId: string | null;
  awayTeamId: string | null;
  homeScore: number | null;
  awayScore: number | null;
}
