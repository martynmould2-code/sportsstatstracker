# Sports Stat Tracker

Browse sports, leagues, teams, and players across **every sport** TheSportsDB
covers — soccer, basketball, baseball, American football, ice hockey, rugby,
cricket, and more — search for any team or player, and follow teams to keep
an eye on their upcoming fixtures and recent results.

## Stack

- **Backend** (`backend/`): Express + TypeScript. Proxies and normalizes
  [TheSportsDB](https://www.thesportsdb.com/api.php) into one generic data
  model (`Sport`, `League`, `Team`, `Player`, `Event`, with a `Stat[]` bag for
  sport-specific facts) so the frontend never branches on sport. Responses are
  cached in memory to stay under the free API tier's rate limits.
- **Frontend** (`frontend/`): React + TypeScript + Vite + Tailwind + React
  Router. Followed teams are stored in the browser's `localStorage` — there's
  no user account system in this version.

## Getting started

```bash
npm install
npm run dev
```

This starts the backend on `http://localhost:4000` and the frontend (Vite) on
`http://localhost:5173`, with `/api/*` requests proxied from the frontend to
the backend. Open `http://localhost:5173`.

To build both workspaces for production:

```bash
npm run build
```

## Configuration

Copy `backend/.env.example` to `backend/.env` if you want to override
defaults:

- `PORT` — backend port (default `4000`).
- `SPORTSDB_API_KEY` — [TheSportsDB](https://www.thesportsdb.com/api.php) API
  key. Defaults to the shared free test key `3`, which is rate-limited and
  doesn't include some endpoints (e.g. live scores, which degrade to an empty
  list rather than erroring). Get your own free or paid key from TheSportsDB
  and drop it in to raise those limits — no code changes needed.

## Project structure

```
backend/
  src/
    services/theSportsDb.ts   TheSportsDB client + raw -> generic mappers
    services/cache.ts         in-memory TTL cache for upstream calls
    types/domain.ts           generic Sport/League/Team/Player/Event/Stat model
    routes/                   REST endpoints under /api/*
frontend/
  src/
    api/client.ts             fetch wrapper for the backend's /api/*
    hooks/useFollowedTeams.ts followed-teams persistence (localStorage)
    pages/                    Home, LeagueList, LeagueDetail, TeamDetail,
                               PlayerDetail, Search, MyTeams
    components/                SportCard, TeamCard, PlayerCard, EventRow,
                               FollowButton, StatTable (generic stat renderer)
```

## Not in scope (yet)

- User accounts / server-side persistence — favorites live in the browser.
- Manual stat entry for personal or pickup games.
- Live scores are best-effort: TheSportsDB's free tier only exposes them on
  paid plans, so that endpoint returns an empty list until a paid key is set.
