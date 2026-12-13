import type { RegionPinDispay } from '../../../types/geo/PinDisplay';
import type { PinLabel } from '../../../types/geo/PinLabel';
import type { PinOverlap } from '../../../types/geo/PinOverlap';
import type { Region } from '../../../types/region';

export interface RegionMapPinProps {
  region: Region;
  priority: number;

  pinDisplay: RegionPinDispay;
  pinLabel: PinLabel;
  pinOverlap: PinOverlap;
}
