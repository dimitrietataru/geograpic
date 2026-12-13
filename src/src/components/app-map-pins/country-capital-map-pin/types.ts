import type { City } from '../../../types/city';
import type { CapitalPinDisplay } from '../../../types/geo/PinDisplay';
import type { PinLabel } from '../../../types/geo/PinLabel';
import type { PinOverlap } from '../../../types/geo/PinOverlap';

export interface CountryCapitalMapPinProps {
  city: City;
  priority: number;

  pinDisplay: CapitalPinDisplay;
  pinLabel: PinLabel;
  pinOverlap: PinOverlap;
}
