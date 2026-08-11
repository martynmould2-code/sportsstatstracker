import { Router } from 'express';
import { getLiveScores } from '../services/theSportsDb.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const eventsRouter = Router();

eventsRouter.get(
  '/live',
  asyncHandler(async (req, res) => {
    const sport = String(req.query.sport ?? '');
    if (!sport) {
      res.status(400).json({ error: 'sport query param is required' });
      return;
    }
    res.json(await getLiveScores(sport));
  }),
);
