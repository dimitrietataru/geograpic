import toString from 'lodash/toString';
import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import type { ExploreQuery } from '../../types/explore';
import type { MapStyle } from '../../types/geo/MapStyle';
import type { MapType } from '../../types/geo/MapType';
import type { PinDisplay } from '../../types/geo/PinDisplay';
import type { PinOverlap } from '../../types/geo/PinOverlap';

const DEFAULT_MAP_STYLE = 'Default';
const DEFAULT_MAP_TYPE = 'World';
const DEFAULT_PIN_DISPLAY = 'Icon';
const DEFAULT_PIN_OVERLAP = 'Always';

export function useExploreFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: ExploreQuery = useMemo((): ExploreQuery => {
    const mapStyle = (searchParams.get('mapStyle') ?? 'Default') as MapStyle;
    const mapType = (searchParams.get('mapType') ?? 'World') as MapType;
    const selectedContinent = toString(searchParams.get('continent'));
    const selectedCountry = toString(searchParams.get('country'));
    const debug = searchParams.get('debug') === 'true';
    const countryPinDisplay = (searchParams.get('countryPinDisplay') ?? DEFAULT_PIN_DISPLAY) as PinDisplay;
    const countryPinOverlap = (searchParams.get('countryPinOverlap') ?? DEFAULT_PIN_OVERLAP) as PinOverlap;
    const capitalPinDisplay = (searchParams.get('capitalPinDisplay') ?? DEFAULT_PIN_DISPLAY) as PinDisplay;
    const capitalPinOverlap = (searchParams.get('capitalPinOverlap') ?? DEFAULT_PIN_OVERLAP) as PinOverlap;

    return {
      mapStyle,
      mapType,
      selectedContinent,
      selectedCountry,
      debug,
      countryPinDisplay,
      countryPinOverlap,
      capitalPinDisplay,
      capitalPinOverlap,
    };
  }, [searchParams]);

  const setFilters = useCallback(
    (updates: ExploreQuery, { replace = false, reset = false } = {}) => {
      setSearchParams(
        prev => {
          const next = new URLSearchParams(prev);

          if (reset) {
            next.set('mapStyle', DEFAULT_MAP_STYLE);
            next.delete('mapType');
            next.delete('continent');
            next.delete('country');

            return next;
          }

          next.set('mapStyle', updates.mapStyle);

          if (updates.mapType) {
            next.set('mapType', toString(updates.mapType));
          } else {
            if (updates.mapStyle === 'Administrative') {
              next.set('mapType', DEFAULT_MAP_TYPE);
            } else {
              next.delete('mapType');
            }
          }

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

          if (updates.debug !== undefined) {
            if (updates.debug) {
              next.set('debug', 'true');
            } else {
              next.delete('debug');
            }
          }

          if (updates.countryPinDisplay !== undefined) {
            if (updates.countryPinDisplay !== DEFAULT_PIN_DISPLAY) {
              next.set('countryPinDisplay', updates.countryPinDisplay);
            } else {
              next.delete('countryPinDisplay');
            }
          }

          if (updates.countryPinOverlap !== undefined) {
            if (updates.countryPinOverlap !== DEFAULT_PIN_OVERLAP) {
              next.set('countryPinOverlap', updates.countryPinOverlap);
            } else {
              next.delete('countryPinOverlap');
            }
          }

          if (updates.capitalPinDisplay !== undefined) {
            if (updates.capitalPinDisplay !== DEFAULT_PIN_DISPLAY) {
              next.set('capitalPinDisplay', updates.capitalPinDisplay);
            } else {
              next.delete('capitalPinDisplay');
            }
          }

          if (updates.capitalPinOverlap !== undefined) {
            if (updates.capitalPinOverlap !== DEFAULT_PIN_OVERLAP) {
              next.set('capitalPinOverlap', updates.capitalPinOverlap);
            } else {
              next.delete('capitalPinOverlap');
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
