import type { MapStyle } from './geo/MapStyle';
import type { MapType } from './geo/MapType';
import type { PinDisplay } from './geo/PinDisplay';
import type { PinLabel } from './geo/PinLabel';
import type { PinOverlap } from './geo/PinOverlap';

export interface ExploreQuery {
  mapStyle: MapStyle;

  mapType?: MapType;
  selectedContinent?: string;
  selectedCountry?: string;
  debug?: boolean;

  countryPinDisplay?: PinDisplay;
  countryPinLabel?: PinLabel;
  countryPinOverlap?: PinOverlap;
  capitalPinDisplay?: PinDisplay;
  capitalPinLabel?: PinLabel;
  capitalPinOverlap?: PinOverlap;
}
