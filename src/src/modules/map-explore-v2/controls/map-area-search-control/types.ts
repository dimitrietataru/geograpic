import type { ControlPosition } from '@vis.gl/react-google-maps';
import type { MapBounds } from '../../../../types/geo/MapBounds';

export interface MapAreaSearchControlProps {
  position: ControlPosition;
  onSearchArea: (bounds: MapBounds) => void;
}
