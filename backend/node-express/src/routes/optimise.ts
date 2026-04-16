import { Router } from 'express';
import * as MatchModel from '../models/Match';
import * as CityModel from '../models/City';
import { NearestNeighbourStrategy } from '../strategies/NearestNeighbourStrategy';
// Tip: You can also import DateOnlyStrategy to compare results
// import { DateOnlyStrategy } from '../strategies/DateOnlyStrategy';

import * as FlightPriceModel from '../models/FlightPrice';
import { calculate } from '../utils/CostCalculator';

import { findBestValue } from '../bonus/BestValueFinder';

const router = Router();

/**
 * Route Optimisation Routes — YOUR TASKS #3 and #5
 */

// ============================================================
//  POST /api/route/optimise — YOUR TASK #3
// ============================================================
//
// TODO: Implement this endpoint
//
// Request body: { matchIds: ["match-1", "match-5", "match-12", ...], originCityId: "city-atlanta" }
//
// Steps:
//   1. Extract matchIds and originCityId from req.body
//   2. Fetch the full match data: MatchModel.getByIds(matchIds)
//   3. Fetch origin city: CityModel.getById(originCityId)
//   4. Create a strategy instance: new NearestNeighbourStrategy()
//      (or new DateOnlyStrategy() to test with the working example first)
//   5. Call strategy.optimise(matches, originCity)
//   6. Return the optimised route as JSON
//
// TIP: Start by using DateOnlyStrategy to verify your endpoint works,
// then switch to NearestNeighbourStrategy once you've implemented it.
//
// ============================================================

router.post('/optimise', (req, res) => {
try {
    // Step 1 — pull matchIds and originCityId out of the request body
    const matchIds = req.body.matchIds;
    const originCityId = req.body.originCityId;

    // Step 2 — basic validation
    if (!matchIds || !Array.isArray(matchIds)) {

      //Bad request error
      res.status(400).json({ error: 'matchIds must be an array' });
      return;
    }

   if (!originCityId) {
      return res.status(400).json({
        error: 'originCityId is required',
      });
    }


    // Step 3 — fetch full match objects from the database
    const matches = MatchModel.getByIds(matchIds);

    // Step 4 — fetch the origin city from the database
    const originCity = CityModel.getById(originCityId);

  if (!originCity) {
      return res.status(404).json({
        error: 'Origin city not found',
      });
    }

    // Step 5 — create the strategy and optimise the route
    const strategy = new NearestNeighbourStrategy();
    const route = strategy.optimise(matches, originCity);

    // Step 6 — send the result back
    res.status(200).json(route);

  } catch (error) {
    
    //Server error
    res.status(500).json({ error: 'Failed to optimise route' });
  }
});

// ============================================================
//  POST /api/route/budget — YOUR TASK #5
// ============================================================
//
// TODO: Implement this endpoint
//
// Request body:
// {
//   "budget": 5000.00,
//   "matchIds": ["match-1", "match-5", "match-12", ...],
//   "originCityId": "city-atlanta"
// }
//
// Steps:
//   1. Extract budget, matchIds, and originCityId from req.body
//   2. Fetch matches by IDs: MatchModel.getByIds(matchIds)
//   3. Fetch origin city: CityModel.getById(originCityId)
//   4. Fetch all flight prices from the database
//   5. Use the CostCalculator to calculate the budget result
//   6. Return the BudgetResult as JSON
//
// Hint: Import and use the CostCalculator from '../utils/CostCalculator'
//
// IMPORTANT CONSTRAINTS:
//   - User MUST attend at least 1 match in each country (USA, Mexico, Canada)
//   - If the budget is insufficient, return feasible=false with:
//     - minimumBudgetRequired: the actual cost
//     - suggestions: ways to reduce cost
//   - If countries are missing, return feasible=false with:
//     - missingCountries: list of countries not covered
//
// ============================================================

router.post('/budget', (req, res) => {
  try {
    // Step 1 — extract values from request body
    const { budget, matchIds, originCityId } = req.body;

    // Step 2 — validate input
    if (!budget || !matchIds || !Array.isArray(matchIds) || !originCityId) {
      return res.status(400).json({ error: 'budget, matchIds, and originCityId are required' });
    }

    // Step 3 — fetch matches
    const matches = MatchModel.getByIds(matchIds);

    // Step 4 — fetch origin city
    const originCity = CityModel.getById(originCityId);
    if (!originCity) {
      return res.status(404).json({ error: 'Origin city not found' });
    }

    // Step 5 — fetch flight prices
    const flightPrices = FlightPriceModel.getAll();

    // Step 6 — calculate budget result
    const result = calculate(matches, budget, originCityId, flightPrices, originCity);

    // Step 7 — return result
    return res.status(200).json(result);

  } catch (error) {
    return res.status(500).json({ error: 'Failed to calculate budget' });
  }
});

// ============================================================
//  POST /api/route/best-value — BONUS CHALLENGE #1
// ============================================================
//
// TODO: Implement this endpoint (BONUS)
//
// Request body:
// {
//   "budget": 5000.00,
//   "originCityId": "city-atlanta"
// }
//
// Steps:
//   1. Extract budget and originCityId from req.body
//   2. Fetch all matches: MatchModel.getAll()
//   3. Fetch origin city: CityModel.getById(originCityId)
//   4. Fetch all flight prices from the database
//   5. Use the BestValueFinder to find the best combination
//   6. Return the BestValueResult as JSON
//
// Hint: Import and use the BestValueFinder from '../bonus/BestValueFinder'
//
// ============================================================

router.post('/best-value', (req, res) => {
  try {
    // Step 1 — extract values
    const { budget, originCityId } = req.body;

    // Step 2 — validate
    if (!budget || !originCityId) {
      return res.status(400).json({ error: 'budget and originCityId are required' });
    }

    // Step 3 — fetch all matches
    const allMatches = MatchModel.getAll();

    // Step 4 — fetch origin city
    const originCity = CityModel.getById(originCityId);
    if (!originCity) {
      return res.status(404).json({ error: 'Origin city not found' });
    }

    // Step 5 — fetch flight prices
    const flightPrices = FlightPriceModel.getAll();

    // Step 6 — find best value combination
    const result = findBestValue(allMatches, budget, originCityId, flightPrices, originCity);

    // Step 7 — return result
    return res.status(200).json(result);

  } catch (error) {
    return res.status(500).json({ error: 'Failed to find best value route' });
  }
});

export default router;
