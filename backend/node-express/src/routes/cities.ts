import { Router } from 'express';
import * as CityModel from '../models/City';

const router = Router();

/**
 * City Routes — YOUR TASK #1
 *
 * Implement the REST endpoints for cities.
 */

// ============================================================
//  GET /api/cities — Return all host cities
// ============================================================
//
// TODO: Implement this endpoint
//
// This should return all 16 host cities as a JSON array.
//
// Hint: The CityModel is already imported and has a getAll() method.
//
// Expected response: [{ id, name, country, latitude, longitude, stadium }, ...]
//
// ============================================================

router.get('/', (_req, res) => {

 try {
    const cities = CityModel.getAll();
    res.status(200).json(cities);

  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch and load cities' });
  }
});

export default router;
