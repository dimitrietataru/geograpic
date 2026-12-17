import type { TravelPinOverlap } from '../../../types/geo/PinOverlap';
import type { Place } from '../../../types/place';

export interface PlaceMapPinProps {
  place: Place;
  priority: number;

  pinOverlap: TravelPinOverlap;
}
