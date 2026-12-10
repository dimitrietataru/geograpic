import type { City } from '../../../types/city';
import type { PinDisplay } from '../../../types/geo/PinDisplay';
import type { PinLabel } from '../../../types/geo/PinLabel';
import type { PinOverlap } from '../../../types/geo/PinOverlap';

export interface CountryCapitalMapPinProps {
  city: City;
  priority: number;

  pinDisplay: PinDisplay;
  pinLabel: PinLabel;
  pinOverlap: PinOverlap;
}
