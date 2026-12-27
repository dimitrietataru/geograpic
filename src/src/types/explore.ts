import type { PlaceFeature } from './enums/PlaceFeature';
import type { MapStyle } from './geo/MapStyle';
import type { MapType } from './geo/MapType';
import type { CapitalPinDisplay, CountryPinDisplay, RegionCapitalDisplay, RegionPinDispay } from './geo/PinDisplay';
import type { PinLabel } from './geo/PinLabel';
import type { PinOverlap, TravelPinOverlap } from './geo/PinOverlap';

export interface ExploreQuery {
  mapStyle: MapStyle;

  mapType?: MapType;
  selectedContinent?: string;
  selectedCountry?: string;
  debug?: boolean;

  countryPinDisplay?: CountryPinDisplay;
  countryPinLabel?: PinLabel;
  countryPinOverlap?: PinOverlap;
  capitalPinDisplay?: CapitalPinDisplay;
  capitalPinLabel?: PinLabel;
  capitalPinOverlap?: PinOverlap;

  regionPinDisplay?: RegionPinDispay;
  regionPinLabel?: PinLabel;
  regionPinOverlap?: PinOverlap;
  regionCapitalPinDisplay?: RegionCapitalDisplay;
  regionCapitalPinLabel?: PinLabel;
  regionCapitalPinOverlap?: PinOverlap;

  travelPinOverlap?: TravelPinOverlap;
  travelFeature?: PlaceFeature;
}
