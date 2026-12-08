import type { MapPoint } from '../../../types/geo/MapPoint';
import type { PinDisplay } from '../../../types/geo/PinDisplay';
import type { PinOverlap } from '../../../types/geo/PinOverlap';

export interface CapitalMapPinProps {
  name: string;
  position: MapPoint;
  priority: number;

  display: PinDisplay;
  overlap: PinOverlap;
}
