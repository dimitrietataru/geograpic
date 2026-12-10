import { useMap } from '@vis.gl/react-google-maps';
import { useEffect, useMemo, useState } from 'react';
import CountryCapitalMapPin from '../../../../../components/app-map-pins/country-capital-map-pin';
import CountryMapPin from '../../../../../components/app-map-pins/country-map-pin';
import { MapPriority } from '../../../../../constants/geo/map-priority';
import { MapZoom } from '../../../../../constants/geo/map-zoom';
import { useExploreFilters } from '../../../../../hooks/filters/useExploreFilters';
import { getCountryFillColor, getCountryStrokeWeight } from '../../../../../mappers/geo/map-colors-mapper';
import { useAppArgsSelector, useAppSelector } from '../../../../../store';
import { getCapitalsByContinentIdSelector } from '../../../../../store/selectors/city-selector';
import { getContinentByCodeSelector } from '../../../../../store/selectors/continent-selector';
import { getCountriesByContinentIdSelector } from '../../../../../store/selectors/country-selector';
import { useAppTheme } from '../../../../../theme/hooks/useAppTheme';
import type { Continent } from '../../../../../types/continent';

function LayerContinentCountries({ continent }: { continent: Continent }) {
  const map = useMap();
  const { filters, setFilters } = useExploreFilters();
  const { theme } = useAppTheme();

  const [infoCountryId, setInfoCountryId] = useState<number>();

  const countries = useAppArgsSelector(getCountriesByContinentIdSelector, continent.id);
  const countriesByPlaceId = useMemo(() => new Map(countries.map(c => [c.googleId, c])), [countries]);
  const countriesByPriority = useMemo(() => [...countries].sort((a, b) => a.area - b.area), [countries]);

  const countryColors = useMemo(
    () => new Map(countries.map(c => [c.googleId, getCountryFillColor(theme, c.code)])),
    [countries, theme],
  );

  useEffect(() => {
    if (!map) {
      return;
    }

    const featureLayer = map.getFeatureLayer('COUNTRY');
    const styleFeatureLayer = () => {
      const zoom = map.getZoom() ?? MapZoom.default;
      const strokeWeight = getCountryStrokeWeight(zoom);

      featureLayer.style = (options: google.maps.FeatureStyleFunctionOptions) => {
        const place = options.feature as google.maps.PlaceFeature;
        const fillColor = countryColors.get(place.placeId);

        if (!fillColor) {
          return null;
        }

        return {
          fillColor: fillColor,
          fillOpacity: 1,
          strokeColor: theme.palette.map.country.base.strokeColor,
          strokeWeight,
        };
      };
    };

    styleFeatureLayer();

    const onZoomChange = map.addListener('zoom_changed', styleFeatureLayer);
    const onCountryClick = featureLayer.addListener('click', (event: google.maps.FeatureMouseEvent) => {
      const place = event.features[0] as google.maps.PlaceFeature;
      const country = countriesByPlaceId.get(place.placeId);
      if (!country) {
        return;
      }

      setFilters({
        mapStyle: 'Administrative',
        mapType: 'Country',
        selectedContinent: continent.code,
        selectedCountry: country.code,
      });
    });

    return () => {
      featureLayer.style = null;
      onZoomChange.remove();
      onCountryClick.remove();
    };
  }, [map, theme, setFilters, continent, countriesByPlaceId, countryColors]);

  return (
    <>
      {countriesByPriority.map((country, index) => (
        <CountryMapPin
          key={country.code}
          country={country}
          priority={MapPriority.country + index}
          onClick={() => setInfoCountryId(country.id)}
          isInfoOpen={infoCountryId === country.id}
          onInfoClose={() => setInfoCountryId(undefined)}
          pinDisplay={filters.countryPinDisplay}
          pinLabel={filters.countryPinLabel}
          pinOverlap={filters.countryPinOverlap}
        />
      ))}
    </>
  );
}

function LayerContinentCapitals({ continent }: { continent: Continent }) {
  const { filters } = useExploreFilters();
  const capitals = useAppArgsSelector(getCapitalsByContinentIdSelector, continent.id);

  const capitalsByPriority = useMemo(() => [...capitals].sort((a, b) => a.population - b.population), [capitals]);

  return (
    <>
      {capitalsByPriority.map((city, index) => (
        <CountryCapitalMapPin
          key={city.id}
          city={city}
          priority={MapPriority.capital + index}
          pinDisplay={filters.capitalPinDisplay}
          pinLabel={filters.capitalPinLabel}
          pinOverlap={filters.capitalPinOverlap}
        />
      ))}
    </>
  );
}

function LayerContinent() {
  const { filters } = useExploreFilters();
  const continent = useAppSelector(getContinentByCodeSelector(filters.selectedContinent));

  return (
    <>
      {continent && <LayerContinentCountries continent={continent} />}
      {continent && <LayerContinentCapitals continent={continent} />}
    </>
  );
}

export default LayerContinent;
