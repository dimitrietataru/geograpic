import { useMap } from '@vis.gl/react-google-maps';
import { useEffect, useMemo } from 'react';
import CountryCapitalMapPin from '../../../../../components/app-map-pins/country-capital-map-pin';
import RegionCapitalMapPin from '../../../../../components/app-map-pins/region-capital-map-pin';
import RegionMapPin from '../../../../../components/app-map-pins/region-map-pin';
import { MapPriority } from '../../../../../constants/geo/map-priority';
import { useExploreFilters } from '../../../../../hooks/filters/useExploreFilters';
import { getCountryFillColor } from '../../../../../mappers/geo/map-colors-mapper';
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
  const { filters } = useExploreFilters();
  const { theme } = useAppTheme();

  const regions = useAppArgsSelector(getRegionsByCountryIdSelector, country.id);
  const regionPlaceIds = useMemo(() => new Set(regions.map(r => r.googleId)), [regions]);
  const regionsByPriority = useMemo(() => [...regions].sort((a, b) => a.area - b.area), [regions]);

  useEffect(() => {
    if (!map) {
      return;
    }

    const fillColor = getCountryFillColor(theme, country.code);

    const featureLayer = map.getFeatureLayer('ADMINISTRATIVE_AREA_LEVEL_1');
    featureLayer.style = (options: google.maps.FeatureStyleFunctionOptions) => {
      const place = options.feature as google.maps.PlaceFeature;
      if (!regionPlaceIds.has(place.placeId)) {
        return null;
      }

      return {
        fillColor,
        fillOpacity: 1,
        strokeColor: theme.palette.common.white,
        strokeWeight: 1,
      };
    };

    return () => {
      featureLayer.style = null;
    };
  }, [map, theme, country.code, regionPlaceIds]);

  return (
    <>
      {regionsByPriority.map((region, index) => (
        <RegionMapPin
          key={region.id}
          region={region}
          priority={MapPriority.region + index}
          pinDisplay={filters.regionPinDisplay}
          pinLabel={filters.regionPinLabel}
          pinOverlap={filters.regionPinOverlap}
        />
      ))}
    </>
  );
}

function LayerCountryCities({ country }: { country: Country }) {
  const { filters } = useExploreFilters();
  const cities = useAppArgsSelector(getCapitalsByCountryIdSelector, country.id);

  const citiesByPriority = useMemo(() => [...cities].sort((a, b) => a.population - b.population), [cities]);

  return (
    <>
      {citiesByPriority.map((city, index) => {
        if ((city.type & CityTypes.Capital) !== 0) {
          return (
            <CountryCapitalMapPin
              key={city.id}
              city={city}
              priority={MapPriority.capital + index}
              pinDisplay={filters.capitalPinDisplay}
              pinLabel={filters.capitalPinLabel}
              pinOverlap={filters.capitalPinOverlap}
            />
          );
        }

        if ((city.type & CityTypes.RegionCapital) !== 0) {
          return (
            <RegionCapitalMapPin
              key={city.id}
              city={city}
              priority={MapPriority.regionCapital + index}
              pinDisplay={filters.regionCapitalPinDisplay}
              pinLabel={filters.regionCapitalPinLabel}
              pinOverlap={filters.regionCapitalPinOverlap}
            />
          );
        }

        return null;
      })}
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
