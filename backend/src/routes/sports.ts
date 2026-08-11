import { Router } from 'express';
import { getAllSports } from '../services/theSportsDb.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const sportsRouter = Router();

sportsRouter.get(
  '/',
  asyncHandler(async (_req, res) => {
    const sports = await getAllSports();
    res.json(sports);
  }),
);
