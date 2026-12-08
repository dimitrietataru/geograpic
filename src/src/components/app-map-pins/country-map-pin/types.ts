import type { Country } from '../../../types/country';
import type { PinDisplay } from '../../../types/geo/PinDisplay';
import type { PinOverlap } from '../../../types/geo/PinOverlap';

export interface CountryMapPinProps {
  country: Country;
  priority: number;
  onClick: () => void;

  isInfoOpen: boolean;
  onInfoClose: () => void;

  display: PinDisplay;
  overlap: PinOverlap;
}
