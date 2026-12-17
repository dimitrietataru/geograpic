import type { SvgIconProps } from '@mui/material';
import type { Place } from '../../../../types/place';

export interface PlacePinIconProps extends SvgIconProps {
  place: Place;
}
