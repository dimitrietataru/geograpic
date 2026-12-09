import toString from 'lodash/toString';
import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import type { ExploreQuery } from '../../types/explore';
import type { MapStyle } from '../../types/geo/MapStyle';
import type { MapType } from '../../types/geo/MapType';
import type { PinDisplay } from '../../types/geo/PinDisplay';
import type { PinLabel } from '../../types/geo/PinLabel';
import type { PinOverlap } from '../../types/geo/PinOverlap';

const DEFAULT_MAP_STYLE = 'Default';
const DEFAULT_MAP_TYPE = 'World';
const DEFAULT_COUNTRY_PIN_DISPLAY = 'Mixt';
const DEFAULT_CAPITAL_PIN_DISPLAY = 'Icon';
const DEFAULT_COUNTRY_PIN_LABEL = 'Code';
const DEFAULT_CAPITAL_PIN_LABEL = 'Name';
const DEFAULT_PIN_OVERLAP = 'Always';

export function useExploreFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo((): Required<ExploreQuery> => {
    const mapStyle = (searchParams.get('mapStyle') ?? 'Default') as MapStyle;
    const mapType = (searchParams.get('mapType') ?? 'World') as MapType;
    const selectedContinent = toString(searchParams.get('continent'));
    const selectedCountry = toString(searchParams.get('country'));
    const debug = searchParams.get('debug') === 'true';
    const countryPinDisplay = (searchParams.get('countryPinDisplay') ?? DEFAULT_COUNTRY_PIN_DISPLAY) as PinDisplay;
    const countryPinLabel = (searchParams.get('countryPinLabel') ?? DEFAULT_COUNTRY_PIN_LABEL) as PinLabel;
    const countryPinOverlap = (searchParams.get('countryPinOverlap') ?? DEFAULT_PIN_OVERLAP) as PinOverlap;
    const capitalPinDisplay = (searchParams.get('capitalPinDisplay') ?? DEFAULT_CAPITAL_PIN_DISPLAY) as PinDisplay;
    const capitalPinLabel = (searchParams.get('capitalPinLabel') ?? DEFAULT_CAPITAL_PIN_LABEL) as PinLabel;
    const capitalPinOverlap = (searchParams.get('capitalPinOverlap') ?? DEFAULT_PIN_OVERLAP) as PinOverlap;

    return {
      mapStyle,
      mapType,
      selectedContinent,
      selectedCountry,
      debug,
      countryPinDisplay,
      countryPinLabel,
      countryPinOverlap,
      capitalPinDisplay,
      capitalPinLabel,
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
            if (updates.countryPinOverlap !== DEFAULT_PIN_OVERLAP) {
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
