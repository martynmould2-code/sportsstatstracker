import { useState } from 'react';
import { api } from '../api/client';
import { TeamCard } from '../components/TeamCard';
import { PlayerCard } from '../components/PlayerCard';
import type { Team, Player } from '../types/domain';

export function Search() {
  const [query, setQuery] = useState('');
  const [teams, setTeams] = useState<Team[] | null>(null);
  const [players, setPlayers] = useState<Player[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function runSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setLoading(true);
    setError(null);
    try {
      const [teamResults, playerResults] = await Promise.all([
        api.searchTeams(q),
        api.searchPlayers(q),
      ]);
      setTeams(teamResults);
      setPlayers(playerResults);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Search</h1>
      <form onSubmit={runSearch} className="flex gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search any team or player, any sport…"
          className="flex-1 rounded-md border border-slate-800 bg-slate-900 px-3 py-2 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-600"
        />
        <button
          type="submit"
          className="rounded-md bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-500"
        >
          Search
        </button>
      </form>

      {loading && <p className="text-slate-400">Searching…</p>}
      {error && <p className="text-red-400">Error: {error}</p>}

      {teams && teams.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-white">Teams</h2>
          <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
            {teams.map((team) => <TeamCard key={team.id} team={team} />)}
          </div>
        </section>
      )}

      {players && players.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-white">Players</h2>
          <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
            {players.map((player) => <PlayerCard key={player.id} player={player} />)}
          </div>
        </section>
      )}

      {teams && players && teams.length === 0 && players.length === 0 && (
        <p className="text-slate-400">No results for "{query}".</p>
      )}
    </div>
  );
}
