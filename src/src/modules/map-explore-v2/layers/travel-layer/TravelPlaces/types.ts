import type { TravelPinOverlap } from '../../../../../types/geo/PinOverlap';
import type { Place } from '../../../../../types/place';

export interface TravelPlacesProps {
  places: Place[];
  overlap: TravelPinOverlap;
}
