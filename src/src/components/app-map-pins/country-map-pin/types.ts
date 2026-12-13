import type { Country } from '../../../types/country';
import type { CountryPinDisplay } from '../../../types/geo/PinDisplay';
import type { PinLabel } from '../../../types/geo/PinLabel';
import type { PinOverlap } from '../../../types/geo/PinOverlap';

export interface CountryMapPinProps {
  country: Country;
  priority: number;
  onClick: () => void;

  isInfoOpen: boolean;
  onInfoClose: () => void;

  pinDisplay: CountryPinDisplay;
  pinLabel: PinLabel;
  pinOverlap: PinOverlap;
}
