import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import type { ErrorRequestHandler } from 'express';
import { sportsRouter } from './routes/sports.js';
import { leaguesRouter } from './routes/leagues.js';
import { teamsRouter } from './routes/teams.js';
import { playersRouter } from './routes/players.js';
import { eventsRouter } from './routes/events.js';

const app = express();
const PORT = process.env.PORT ?? 4000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/api/sports', sportsRouter);
app.use('/api/leagues', leaguesRouter);
app.use('/api/teams', teamsRouter);
app.use('/api/players', playersRouter);
app.use('/api/events', eventsRouter);

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
};
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Sports Stat Tracker API listening on http://localhost:${PORT}`);
});
