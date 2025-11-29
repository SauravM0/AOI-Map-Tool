import { describe, it, expect } from 'vitest';
import { getAoisBounds } from '../../src/utils/geoUtils';
import type { Aoi } from '../../src/types/aoi';

describe('geoUtils', () => {
  describe('getAoisBounds', () => {
    it('should return null for empty AOI list', () => {
      expect(getAoisBounds([])).toBeNull();
    });

    it('should calculate correct bounds for a single AOI', () => {
      const aois: Aoi[] = [
        {
          id: '1',
          name: 'Test',
          source: 'drawn',
          geometry: {
            type: 'Polygon',
            coordinates: [
              [10, 20],
              [15, 25],
              [10, 25],
            ], // [lat, lng]
          },
        },
      ];
      const bounds = getAoisBounds(aois);
      expect(bounds).toEqual([
        [10, 20],
        [15, 25],
      ]);
    });

    it('should calculate correct bounds for multiple AOIs', () => {
      const aois: Aoi[] = [
        {
          id: '1',
          name: 'Test 1',
          source: 'drawn',
          geometry: {
            type: 'Polygon',
            coordinates: [
              [0, 0],
              [10, 10],
            ],
          },
        },
        {
          id: '2',
          name: 'Test 2',
          source: 'drawn',
          geometry: {
            type: 'Polygon',
            coordinates: [
              [-10, -10],
              [5, 5],
            ],
          },
        },
      ];
      const bounds = getAoisBounds(aois);
      expect(bounds).toEqual([
        [-10, -10],
        [10, 10],
      ]);
    });
  });
});
