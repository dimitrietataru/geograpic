import type { TravelPinOverlap } from '../../../../../types/geo/PinOverlap';
import type { Place } from '../../../../../types/place';

export interface SmartTravelPlacesProps {
  places: Place[];
  overlap: TravelPinOverlap;
}
