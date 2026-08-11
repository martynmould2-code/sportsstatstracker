import { useCallback, useEffect, useState } from 'react';

export interface FollowedTeam {
  id: string;
  name: string;
  badge: string | null;
  sport: string;
}

const STORAGE_KEY = 'sst:followedTeams';

function readStored(): FollowedTeam[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as FollowedTeam[]) : [];
  } catch {
    return [];
  }
}

export function useFollowedTeams() {
  const [followed, setFollowed] = useState<FollowedTeam[]>(readStored);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(followed));
  }, [followed]);

  const isFollowing = useCallback(
    (teamId: string) => followed.some((t) => t.id === teamId),
    [followed],
  );

  const follow = useCallback((team: FollowedTeam) => {
    setFollowed((prev) => (prev.some((t) => t.id === team.id) ? prev : [...prev, team]));
  }, []);

  const unfollow = useCallback((teamId: string) => {
    setFollowed((prev) => prev.filter((t) => t.id !== teamId));
  }, []);

  const toggle = useCallback(
    (team: FollowedTeam) => {
      if (isFollowing(team.id)) unfollow(team.id);
      else follow(team);
    },
    [isFollowing, follow, unfollow],
  );

  return { followed, isFollowing, follow, unfollow, toggle };
}
