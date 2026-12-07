import type { MapStyle } from './geo/MapStyle';
import type { MapType } from './geo/MapType';
import type { PinDisplay } from './geo/PinDisplay';
import type { PinOverlap } from './geo/PinOverlap';

export interface ExploreQuery {
  mapStyle: MapStyle;

  mapType?: MapType;
  selectedContinent?: string;
  selectedCountry?: string;
  debug?: boolean;

  countryPinDisplay?: PinDisplay;
  countryPinOverlap?: PinOverlap;
  capitalPinDisplay?: PinDisplay;
  capitalPinOverlap?: PinOverlap;
}
