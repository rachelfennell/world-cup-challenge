import { NearestNeighbourStrategy } from '../src/strategies/NearestNeighbourStrategy';
import { MatchWithCity } from '../src/strategies/RouteStrategy';

// Helper function
const makeMatch = (
  id: string,
  kickoff: string,
  country: string,
  lat: number,
  lng: number
): MatchWithCity => ({
  id,
  kickoff,
  group: 'A',
  matchDay: 1,
  ticketPrice: 100,
  homeTeam: { id: 'h1', name: 'Home', code: 'HME', group: 'A' },
  awayTeam: { id: 'a1', name: 'Away', code: 'AWY', group: 'A' },
  city: {
    id: `city-${id}`,
    name: `City ${id}`,
    country,
    latitude: lat,
    longitude: lng,
    stadium: 'Stadium',
    accommodation_per_night: 100,
  },
});


/**
 * NearestNeighbourStrategyTest — YOUR TASK #4
 *
 * ============================================================
 * WHAT YOU NEED TO IMPLEMENT:
 * ============================================================
 *
 * Write unit tests for the NearestNeighbourStrategy.
 * Each test has a TODO comment explaining what to test.
 *
 */

describe('NearestNeighbourStrategy', () => {
  let strategy: NearestNeighbourStrategy;

  beforeEach(() => {
    strategy = new NearestNeighbourStrategy();
  });

  // Test 1
  it('should return a valid route for multiple matches (happy path)', () => {
    // Arrange
    const matches = [
      makeMatch('1', '2026-06-11T18:00:00', 'USA',    33.75, -84.39),
      makeMatch('2', '2026-06-13T18:00:00', 'Mexico', 19.43, -99.13),
      makeMatch('3', '2026-06-15T18:00:00', 'Canada', 43.65, -79.38),
    ];

    // Act
    const route = strategy.optimise(matches);

    // Assert
    expect(route.stops.length).toBe(3);
    expect(route.totalDistance).toBeGreaterThan(0);
    expect(route.strategy).toBe('nearest-neighbour');
  });

  // Test 2
  it('should return an empty route for empty matches', () => {
    // Arrange
    const matches: MatchWithCity[] = [];

    // Act
    const route = strategy.optimise(matches);

    // Assert
    expect(route.stops).toHaveLength(0);
    expect(route.totalDistance).toBe(0);
  });

  // Test 3
  it('should return zero distance for a single match', () => {
    // Arrange
    const matches = [
      makeMatch('1', '2026-06-11T18:00:00', 'USA', 33.75, -84.39),
    ];

    // Act
    const route = strategy.optimise(matches);

    // Assert
    expect(route.stops.length).toBe(1);
    expect(route.totalDistance).toBe(0);
  });

});