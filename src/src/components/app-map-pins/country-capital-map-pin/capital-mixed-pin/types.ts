import type { City } from '../../../../types/city';
import type { PinLabel } from '../../../../types/geo/PinLabel';

export interface CapitalMixedPinProps {
  city: City;
  labelType: PinLabel;
  isHighlighted: boolean;
}
