import { Router } from 'express';
import * as MatchModel from '../models/Match';

const router = Router();

/**
 * Match Routes — YOUR TASK #2
 *
 * Implement the REST endpoints for matches.
 */

// ============================================================
//  GET /api/matches — Return matches with optional filters
// ============================================================
//
// TODO: Implement this endpoint
//
// Query parameters (both optional):
//   ?city=city-atlanta    → filter by city ID
//   ?date=2026-06-14      → filter by date (YYYY-MM-DD)
//
// Hint: MatchModel.getAll() accepts an optional filters object:
//   MatchModel.getAll({ city: 'city-atlanta', date: '2026-06-14' })
//
// The model already handles the filtering — you just need to
// extract the query params and pass them through.
//
// Expected response: [{ id, homeTeam, awayTeam, city, kickoff, group, matchDay }, ...]
//   where homeTeam, awayTeam, and city are full objects (not just IDs)
//
// ============================================================

router.get('/', (_req, res) => {
  
  try {
    const city = _req.query.city as string | undefined;
    const date = _req.query.date as string | undefined;

    const matches = MatchModel.getAll({ city, date });

    res.status(200).json(matches);
  } catch (error) {

    res.status(500).json({ error: 'Failed to fetch and load matches' });
  }
});

// ============================================================
//  GET /api/matches/:id — Return a single match by ID
// ============================================================
//
// TODO: Implement this endpoint
//
// Hint: MatchModel.getById(id) returns a match or undefined.
// Return 404 if the match is not found.
//
// ============================================================

router.get('/:id', (_req, res) => {
  
  try {
    const match = MatchModel.getById(_req.params.id);

    if (!match) {
      res.status(404).json({ error: 'Match not found' });
      return;

    }
    res.status(200).json(match);

  } catch (error) {
    
    res.status(500).json({ error: 'Failed to fetch and load match' });
  }
});







export default router;
