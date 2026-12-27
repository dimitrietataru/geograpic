import toNumber from 'lodash/toNumber';
import toString from 'lodash/toString';
import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { PlaceFeature } from '../../types/enums/PlaceFeature';
import type { ExploreQuery } from '../../types/explore';
import type { MapStyle } from '../../types/geo/MapStyle';
import type { MapType } from '../../types/geo/MapType';
import type {
  CapitalPinDisplay,
  CountryPinDisplay,
  RegionCapitalDisplay,
  RegionPinDispay,
} from '../../types/geo/PinDisplay';
import type { PinLabel } from '../../types/geo/PinLabel';
import type { PinOverlap, TravelPinOverlap } from '../../types/geo/PinOverlap';

const DEFAULT_MAP_STYLE = 'Administrative';
const DEFAULT_MAP_TYPE = 'World';
const DEFAULT_COUNTRY_PIN_DISPLAY = 'Mixed';
const DEFAULT_COUNTRY_PIN_LABEL = 'Code';
const DEFAULT_COUNTRY_PIN_OVERLAP = 'Always';
const DEFAULT_CAPITAL_PIN_DISPLAY = 'Icon';
const DEFAULT_CAPITAL_PIN_LABEL = 'Name';
const DEFAULT_CAPITAL_PIN_OVERLAP = 'Always';
const DEFAULT_REGION_PIN_DISPLAY = 'Label';
const DEFAULT_REGION_PIN_LABEL = 'Name';
const DEFAULT_REGION_PIN_OVERLAP = 'Always';
const DEFAULT_REGION_CAPITAL_PIN_DISPLAY = 'Mixed';
const DEFAULT_REGION_CAPITAL_PIN_LABEL = 'Code';
const DEFAULT_REGION_CAPITAL_PIN_OVERLAP = 'Always';
const DEFAULT_TRAVEL_PIN_OVERLAP = 'Smart';
const DEFAULT_FEATURE = PlaceFeature.None;

export function useExploreFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo((): Required<ExploreQuery> => {
    const mapStyle = (searchParams.get('style') ?? DEFAULT_MAP_STYLE) as MapStyle;
    const mapType = (searchParams.get('type') ?? DEFAULT_MAP_TYPE) as MapType;
    const selectedContinent = toString(searchParams.get('continent'));
    const selectedCountry = toString(searchParams.get('country'));
    const countryPinDisplay = (searchParams.get('countryPinDisplay') ??
      DEFAULT_COUNTRY_PIN_DISPLAY) as CountryPinDisplay;
    const countryPinLabel = (searchParams.get('countryPinLabel') ?? DEFAULT_COUNTRY_PIN_LABEL) as PinLabel;
    const countryPinOverlap = (searchParams.get('countryPinOverlap') ?? DEFAULT_COUNTRY_PIN_OVERLAP) as PinOverlap;
    const capitalPinDisplay = (searchParams.get('capitalPinDisplay') ??
      DEFAULT_CAPITAL_PIN_DISPLAY) as CapitalPinDisplay;
    const capitalPinLabel = (searchParams.get('capitalPinLabel') ?? DEFAULT_CAPITAL_PIN_LABEL) as PinLabel;
    const capitalPinOverlap = (searchParams.get('capitalPinOverlap') ?? DEFAULT_CAPITAL_PIN_OVERLAP) as PinOverlap;
    const regionPinDisplay = (searchParams.get('regionPinDisplay') ?? DEFAULT_REGION_PIN_DISPLAY) as RegionPinDispay;
    const regionPinLabel = (searchParams.get('regionPinLabel') ?? DEFAULT_REGION_PIN_LABEL) as PinLabel;
    const regionPinOverlap = (searchParams.get('regionPinOverlap') ?? DEFAULT_REGION_PIN_OVERLAP) as PinOverlap;
    const regionCapitalPinDisplay = (searchParams.get('rCapitalPinDisplay') ??
      DEFAULT_REGION_CAPITAL_PIN_DISPLAY) as RegionCapitalDisplay;
    const regionCapitalPinLabel = (searchParams.get('rCapitalPinLabel') ??
      DEFAULT_REGION_CAPITAL_PIN_LABEL) as PinLabel;
    const regionCapitalPinOverlap = (searchParams.get('rCapitalPinOverlap') ??
      DEFAULT_REGION_CAPITAL_PIN_OVERLAP) as PinOverlap;
    const travelPinOverlap = (searchParams.get('travelPinOverlap') ?? DEFAULT_TRAVEL_PIN_OVERLAP) as TravelPinOverlap;
    const travelFeature = toNumber(searchParams.get('feature') ?? DEFAULT_FEATURE);
    const debug = searchParams.get('debug') === 'true';

    return {
      mapStyle,
      mapType,
      selectedContinent,
      selectedCountry,
      countryPinDisplay,
      countryPinLabel,
      countryPinOverlap,
      capitalPinDisplay,
      capitalPinLabel,
      capitalPinOverlap,
      regionPinDisplay,
      regionPinLabel,
      regionPinOverlap,
      regionCapitalPinDisplay,
      regionCapitalPinLabel,
      regionCapitalPinOverlap,
      travelPinOverlap,
      travelFeature,
      debug,
    };
  }, [searchParams]);

  const setFilters = useCallback(
    (updates: ExploreQuery, { replace = false, reset = false } = {}) => {
      setSearchParams(
        prev => {
          const next = new URLSearchParams(prev);

          if (reset) {
            next.set('style', DEFAULT_MAP_STYLE);
            next.delete('type');
            next.delete('continent');
            next.delete('country');
            next.delete('feature');

            return next;
          }

          next.set('style', updates.mapStyle);

          if (updates.mapType) {
            next.set('type', toString(updates.mapType));
          } else {
            if (updates.mapStyle === 'Administrative') {
              next.set('type', DEFAULT_MAP_TYPE);
            } else {
              next.delete('type');
            }
          }

          if (updates.mapStyle === 'Administrative') {
            if (updates.selectedContinent) {
              next.set('continent', toString(updates.selectedContinent));
            } else {
              next.delete('continent');
            }

            if (updates.selectedCountry) {
              next.set('country', toString(updates.selectedCountry));
            } else {
              next.delete('country');
            }

            if (updates.countryPinDisplay !== undefined) {
              if (updates.countryPinDisplay !== DEFAULT_COUNTRY_PIN_DISPLAY) {
                next.set('countryPinDisplay', updates.countryPinDisplay);
              } else {
                next.delete('countryPinDisplay');
              }
            }

            if (updates.countryPinLabel !== undefined) {
              if (updates.countryPinLabel !== DEFAULT_COUNTRY_PIN_LABEL) {
                next.set('countryPinLabel', updates.countryPinLabel);
              } else {
                next.delete('countryPinLabel');
              }
            }

            if (updates.countryPinOverlap !== undefined) {
              if (updates.countryPinOverlap !== DEFAULT_COUNTRY_PIN_OVERLAP) {
                next.set('countryPinOverlap', updates.countryPinOverlap);
              } else {
                next.delete('countryPinOverlap');
              }
            }

            if (updates.capitalPinDisplay !== undefined) {
              if (updates.capitalPinDisplay !== DEFAULT_CAPITAL_PIN_DISPLAY) {
                next.set('capitalPinDisplay', updates.capitalPinDisplay);
              } else {
                next.delete('capitalPinDisplay');
              }
            }

            if (updates.capitalPinLabel !== undefined) {
              if (updates.capitalPinLabel !== DEFAULT_CAPITAL_PIN_LABEL) {
                next.set('capitalPinLabel', updates.capitalPinLabel);
              } else {
                next.delete('capitalPinLabel');
              }
            }

            if (updates.capitalPinOverlap !== undefined) {
              if (updates.capitalPinOverlap !== DEFAULT_CAPITAL_PIN_OVERLAP) {
                next.set('capitalPinOverlap', updates.capitalPinOverlap);
              } else {
                next.delete('capitalPinOverlap');
              }
            }

            if (updates.regionPinDisplay !== undefined) {
              if (updates.regionPinDisplay !== DEFAULT_REGION_PIN_DISPLAY) {
                next.set('regionPinDisplay', updates.regionPinDisplay);
              } else {
                next.delete('regionPinDisplay');
              }
            }

            if (updates.regionPinLabel !== undefined) {
              if (updates.regionPinLabel !== DEFAULT_REGION_PIN_LABEL) {
                next.set('regionPinLabel', updates.regionPinLabel);
              } else {
                next.delete('regionPinLabel');
              }
            }

            if (updates.regionPinOverlap !== undefined) {
              if (updates.regionPinOverlap !== DEFAULT_REGION_PIN_OVERLAP) {
                next.set('regionPinOverlap', updates.regionPinOverlap);
              } else {
                next.delete('regionPinOverlap');
              }
            }

            if (updates.regionCapitalPinDisplay !== undefined) {
              if (updates.regionCapitalPinDisplay !== DEFAULT_REGION_CAPITAL_PIN_DISPLAY) {
                next.set('rCapitalPinDisplay', updates.regionCapitalPinDisplay);
              } else {
                next.delete('rCapitalPinDisplay');
              }
            }

            if (updates.regionCapitalPinLabel !== undefined) {
              if (updates.regionCapitalPinLabel !== DEFAULT_REGION_CAPITAL_PIN_LABEL) {
                next.set('rCapitalPinLabel', updates.regionCapitalPinLabel);
              } else {
                next.delete('rCapitalPinLabel');
              }
            }

            if (updates.regionCapitalPinOverlap !== undefined) {
              if (updates.regionCapitalPinOverlap !== DEFAULT_REGION_CAPITAL_PIN_OVERLAP) {
                next.set('rCapitalPinOverlap', updates.regionCapitalPinOverlap);
              } else {
                next.delete('rCapitalPinOverlap');
              }
            }
          } else {
            next.delete('continent');
            next.delete('country');

            next.delete('countryPinDisplay');
            next.delete('countryPinLabel');
            next.delete('countryPinOverlap');

            next.delete('capitalPinDisplay');
            next.delete('capitalPinLabel');
            next.delete('capitalPinOverlap');

            next.delete('regionPinDisplay');
            next.delete('regionPinLabel');
            next.delete('regionPinOverlap');

            next.delete('rCapitalPinDisplay');
            next.delete('rCapitalPinLabel');
            next.delete('rCapitalPinOverlap');
          }

          if (updates.mapStyle === 'Travel') {
            if (updates.travelPinOverlap !== undefined) {
              if (updates.travelPinOverlap !== DEFAULT_TRAVEL_PIN_OVERLAP) {
                next.set('travelPinOverlap', updates.travelPinOverlap);
              } else {
                next.delete('travelPinOverlap');
              }
            }

            if (updates.travelFeature !== undefined) {
              if (updates.travelFeature !== DEFAULT_FEATURE) {
                next.set('feature', toString(updates.travelFeature));
              } else {
                next.delete('feature');
              }
            }
          } else {
            next.delete('travelPinOverlap');
            next.delete('feature');
          }

          if (updates.debug !== undefined) {
            if (updates.debug) {
              next.set('debug', 'true');
            } else {
              next.delete('debug');
            }
          }

          return next;
        },
        { replace },
      );
    },
    [setSearchParams],
  );

  return { filters, setFilters };
}
