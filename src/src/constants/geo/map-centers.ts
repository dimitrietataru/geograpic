import type { MapPoint } from '../../types/geo/MapPoint';

export const WORLD_CENTER: MapPoint = { lat: 22.5, lng: 8 };

export const CONTINENT_CENTERS: Record<string, MapPoint> = {
  AF: { lat: 1.2572, lng: 16.2239 },
  AS: { lat: 22.2176, lng: 85.7412 },
  EU: { lat: 52.4465, lng: 21.6002 },
  OC: { lat: -18.948, lng: 161.3542 },
  NA: { lat: 39.2951, lng: -96.8106 },
  SA: { lat: -22.0337, lng: -58.0607 },
};
