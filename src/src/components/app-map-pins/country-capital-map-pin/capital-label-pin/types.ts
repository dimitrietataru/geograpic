import type { City } from '../../../../types/city';
import type { PinLabel } from '../../../../types/geo/PinLabel';

export interface CapitalLabelPinProps {
  city: City;
  labelType: PinLabel;
  isHighlighted: boolean;
}
