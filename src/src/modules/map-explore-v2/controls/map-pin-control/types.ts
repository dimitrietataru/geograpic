import type { ControlPosition } from '@vis.gl/react-google-maps';
import type { PinDisplay } from '../../../../types/geo/PinDisplay';
import type { PinOverlap } from '../../../../types/geo/PinOverlap';

export interface MapPinControlProps {
  position: ControlPosition;
}

export interface PinSectionProps {
  title: string;
  display?: PinDisplay;
  overlap?: PinOverlap;
  onDisplayChange: (display: PinDisplay) => void;
  onOverlapChange: (overlap: PinOverlap) => void;
}
