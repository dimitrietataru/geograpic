import type { MapPoint } from '../../../types/geo/MapPoint';

export interface CapitalMapPinProps {
  name: string;
  position: MapPoint;
  priority: number;
}
