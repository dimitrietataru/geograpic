import type { MapBounds } from '../../types/geo/MapBounds';

export const WORLD_BOUNDS: MapBounds = { north: 85, south: -85, west: -180, east: 180 };

export const CONTINENT_BOUNDS: Record<string, MapBounds> = {
  AF: { north: 37.3482, south: -34.8337, west: -25.361, east: 57.8089 },
  AS: { north: 55.4428, south: -11.0075, west: 25.6654, east: 145.817 },
  EU: { north: 70.0922, south: 34.8008, west: -24.5329, east: 67.7333 },
  OC: { north: 14.7234, south: -52.6194, west: 112.9209, east: -150.2125 },
  NA: { north: 71.3867, south: 7.2035, west: -141.0018, east: -52.6194 },
  SA: { north: 12.4584, south: -56.5258, west: -81.3285, east: -34.793 },
};
