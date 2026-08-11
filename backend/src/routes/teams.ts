import { Router } from 'express';
import {
  searchTeams,
  getTeam,
  getPlayersInTeam,
  getNextEventsForTeam,
  getPastEventsForTeam,
} from '../services/theSportsDb.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const teamsRouter = Router();

teamsRouter.get(
  '/search',
  asyncHandler(async (req, res) => {
    const q = String(req.query.q ?? '');
    if (!q) {
      res.status(400).json({ error: 'q query param is required' });
      return;
    }
    res.json(await searchTeams(q));
  }),
);

teamsRouter.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const team = await getTeam(req.params.id);
    if (!team) {
      res.status(404).json({ error: 'Team not found' });
      return;
    }
    res.json(team);
  }),
);

teamsRouter.get(
  '/:id/players',
  asyncHandler(async (req, res) => {
    res.json(await getPlayersInTeam(req.params.id));
  }),
);

teamsRouter.get(
  '/:id/events/next',
  asyncHandler(async (req, res) => {
    res.json(await getNextEventsForTeam(req.params.id));
  }),
);

teamsRouter.get(
  '/:id/events/past',
  asyncHandler(async (req, res) => {
    res.json(await getPastEventsForTeam(req.params.id));
  }),
);
