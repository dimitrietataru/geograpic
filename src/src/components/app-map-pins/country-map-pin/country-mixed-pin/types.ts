import type { Country } from '../../../../types/country';
import type { PinLabel } from '../../../../types/geo/PinLabel';

export interface CountryMixedPinProps {
  country: Country;
  labelType: PinLabel;
  isHighlighted: boolean;
}
