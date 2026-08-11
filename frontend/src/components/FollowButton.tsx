import { useFollowedTeams } from '../hooks/useFollowedTeams';
import type { Team } from '../types/domain';

export function FollowButton({ team }: { team: Team }) {
  const { isFollowing, toggle } = useFollowedTeams();
  const following = isFollowing(team.id);

  return (
    <button
      onClick={() =>
        toggle({ id: team.id, name: team.name, badge: team.badge, sport: team.sport })
      }
      className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
        following
          ? 'bg-slate-800 text-slate-200 hover:bg-slate-700'
          : 'bg-emerald-600 text-white hover:bg-emerald-500'
      }`}
    >
      {following ? '✓ Following' : '+ Follow'}
    </button>
  );
}
