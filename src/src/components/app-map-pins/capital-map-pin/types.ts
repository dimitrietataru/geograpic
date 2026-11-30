import type { MapPoint } from '../../../types/geo/MapPoint';

export interface CapitalMapPinProps {
  name: string;

  continentCode: string;
  priority: number;

  position: MapPoint;
}
