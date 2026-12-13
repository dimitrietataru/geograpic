import type { PinLabel } from '../../../../types/geo/PinLabel';
import type { Region } from '../../../../types/region';

export interface RegionLabelPinProps {
  region: Region;
  labelType: PinLabel;
  isHighlighted: boolean;
}
