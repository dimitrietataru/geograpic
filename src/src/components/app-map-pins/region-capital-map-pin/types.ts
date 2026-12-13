import type { City } from '../../../types/city';
import type { RegionCapitalDisplay } from '../../../types/geo/PinDisplay';
import type { PinLabel } from '../../../types/geo/PinLabel';
import type { PinOverlap } from '../../../types/geo/PinOverlap';

export interface RegionCapitalMapPinProps {
  city: City;
  priority: number;

  pinDisplay: RegionCapitalDisplay;
  pinLabel: PinLabel;
  pinOverlap: PinOverlap;
}
