import { Router } from 'express';
import { searchPlayers, getPlayer } from '../services/theSportsDb.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const playersRouter = Router();

playersRouter.get(
  '/search',
  asyncHandler(async (req, res) => {
    const q = String(req.query.q ?? '');
    if (!q) {
      res.status(400).json({ error: 'q query param is required' });
      return;
    }
    res.json(await searchPlayers(q));
  }),
);

playersRouter.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const player = await getPlayer(req.params.id);
    if (!player) {
      res.status(404).json({ error: 'Player not found' });
      return;
    }
    res.json(player);
  }),
);
