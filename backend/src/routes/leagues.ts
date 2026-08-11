import { Router } from 'express';
import {
  getLeaguesBySport,
  getLeague,
  getTeamsInLeague,
  getNextEventsForLeague,
  getPastEventsForLeague,
} from '../services/theSportsDb.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const leaguesRouter = Router();

leaguesRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const sport = String(req.query.sport ?? '');
    if (!sport) {
      res.status(400).json({ error: 'sport query param is required' });
      return;
    }
    res.json(await getLeaguesBySport(sport));
  }),
);

leaguesRouter.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const league = await getLeague(req.params.id);
    if (!league) {
      res.status(404).json({ error: 'League not found' });
      return;
    }
    res.json(league);
  }),
);

leaguesRouter.get(
  '/:id/teams',
  asyncHandler(async (req, res) => {
    res.json(await getTeamsInLeague(req.params.id));
  }),
);

leaguesRouter.get(
  '/:id/events/next',
  asyncHandler(async (req, res) => {
    res.json(await getNextEventsForLeague(req.params.id));
  }),
);

leaguesRouter.get(
  '/:id/events/past',
  asyncHandler(async (req, res) => {
    res.json(await getPastEventsForLeague(req.params.id));
  }),
);
