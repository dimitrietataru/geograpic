import type { Country } from '../../../../types/country';
import type { PinLabel } from '../../../../types/geo/PinLabel';

export interface CountryLabelPinProps {
  country: Country;
  labelType: PinLabel;
  isHighlighted: boolean;
}
