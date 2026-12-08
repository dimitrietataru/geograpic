import { useMap } from '@vis.gl/react-google-maps';
import { useEffect, useMemo } from 'react';
import CapitalMapPin from '../../../../../components/app-map-pins/capital-map-pin';
import { MapPriority } from '../../../../../constants/geo/map-priority';
import { useExploreFilters } from '../../../../../hooks/filters/useExploreFilters';
import { useAppArgsSelector, useAppSelector } from '../../../../../store';
import { getCapitalsByCountryIdSelector } from '../../../../../store/selectors/city-selector';
import { getContinentByCodeSelector } from '../../../../../store/selectors/continent-selector';
import { getCountryByCodeSelector } from '../../../../../store/selectors/country-selector';
import { getRegionsByCountryIdSelector } from '../../../../../store/selectors/region-selector';
import { useAppTheme } from '../../../../../theme/hooks/useAppTheme';
import type { Country } from '../../../../../types/country';
import { CityTypes } from '../../../../../types/enums/CityTypes';

function LayerCountryRegions({ country }: { country: Country }) {
  const map = useMap();
  const { theme } = useAppTheme();

  const regions = useAppArgsSelector(getRegionsByCountryIdSelector, country.id);
  const regionPlaceIds = useMemo(() => new Set(regions.map(r => r.googleId)), [regions]);

  useEffect(() => {
    if (!map) {
      return;
    }

    const featureLayer = map.getFeatureLayer('ADMINISTRATIVE_AREA_LEVEL_1');
    featureLayer.style = (options: google.maps.FeatureStyleFunctionOptions) => {
      const place = options.feature as google.maps.PlaceFeature;
      if (!regionPlaceIds.has(place.placeId)) {
        return null;
      }

      return {
        fillOpacity: 0,
        strokeColor: theme.palette.common.white,
        strokeWeight: 1,
      };
    };

    return () => {
      featureLayer.style = null;
    };
  }, [map, theme, regionPlaceIds]);

  return null;
}

function LayerCountryCities({ country }: { country: Country }) {
  const { filters } = useExploreFilters();
  const cities = useAppArgsSelector(getCapitalsByCountryIdSelector, country.id);

  const citiesByPriority = useMemo(() => [...cities].sort((a, b) => a.population - b.population), [cities]);

  return (
    <>
      {citiesByPriority.map((city, index) => (
        <CapitalMapPin
          key={city.id}
          name={city.name}
          priority={((city.type & CityTypes.Capital) !== 0 ? MapPriority.capital : MapPriority.city) + index}
          position={{ lat: city.pointLat, lng: city.pointLng }}
          display={filters.capitalPinDisplay}
          overlap={filters.capitalPinOverlap}
        />
      ))}
    </>
  );
}

function LayerCountry() {
  const map = useMap();
  const { filters } = useExploreFilters();
  const { theme } = useAppTheme();

  const continent = useAppSelector(getContinentByCodeSelector(filters.selectedContinent));
  const country = useAppSelector(getCountryByCodeSelector(filters.selectedCountry));

  useEffect(() => {
    if (!map || !continent || !country) {
      return;
    }

    const featureLayer = map.getFeatureLayer('COUNTRY');
    featureLayer.style = (options: google.maps.FeatureStyleFunctionOptions) => {
      const place = options.feature as google.maps.PlaceFeature;
      if (place.placeId !== country.googleId) {
        return null;
      }

      return {
        fillOpacity: 0,
        strokeColor: theme.palette.common.white,
        strokeWeight: 2,
      };
    };

    return () => {
      featureLayer.style = null;
    };
  }, [map, theme, continent, country]);

  return (
    <>
      {country && <LayerCountryRegions country={country} />}
      {country && <LayerCountryCities country={country} />}
    </>
  );
}

export default LayerCountry;
