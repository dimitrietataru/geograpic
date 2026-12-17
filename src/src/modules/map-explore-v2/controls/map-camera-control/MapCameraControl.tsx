import { useMap } from '@vis.gl/react-google-maps';
import { useEffect, useRef } from 'react';
import { WORLD_BOUNDS } from '../../../../constants/geo/map-bounds';
import { WORLD_CENTER } from '../../../../constants/geo/map-centers';
import { MapZoom } from '../../../../constants/geo/map-zoom';
import { useExploreFilters } from '../../../../hooks/filters/useExploreFilters';
import { toBoundary } from '../../../../mappers/geo/boundaries-mapper';
import { toCenter } from '../../../../mappers/geo/center-mapper';
import { useAppSelector } from '../../../../store';
import { getCountryByCodeSelector } from '../../../../store/selectors/country-selector';

function MapCameraControl() {
  const map = useMap();
  const { filters } = useExploreFilters();

  const previousMap = useRef<google.maps.Map | null>(null);
  const country = useAppSelector(getCountryByCodeSelector(filters.selectedCountry));

  useEffect(() => {
    if (!map) {
      return;
    }

    if (filters.mapStyle === 'Default') {
      map.setOptions({
        minZoom: MapZoom.min,
        maxZoom: MapZoom.max,
        restriction: { latLngBounds: WORLD_BOUNDS, strictBounds: true },
      });
    }

    if (filters.mapStyle === 'Travel') {
      map.setOptions({
        minZoom: MapZoom.min,
        maxZoom: MapZoom.max,
        restriction: { latLngBounds: WORLD_BOUNDS, strictBounds: true },
      });
    }

    if (filters.mapStyle === 'Administrative' && filters.mapType === 'World') {
      map.setOptions({
        minZoom: MapZoom.administrative.min,
        maxZoom: MapZoom.administrative.world.max,
        restriction: { latLngBounds: WORLD_BOUNDS, strictBounds: true },
      });

      if (map === previousMap.current) {
        map.panTo(WORLD_CENTER);
        map.setZoom(MapZoom.administrative.default);
      } else {
        map.moveCamera({ center: WORLD_CENTER, zoom: MapZoom.administrative.default });
      }
    }

    if (filters.mapStyle === 'Administrative' && filters.mapType === 'Continent' && filters.selectedContinent) {
      const boundary = toBoundary(filters.selectedContinent);
      const center = toCenter(filters.selectedContinent);

      map.setOptions({ maxZoom: MapZoom.administrative.continent.max });
      map.panTo(center);
      map.fitBounds(boundary, 32);
    }

    if (filters.mapStyle === 'Administrative' && filters.mapType === 'Country' && country) {
      const boundary = {
        north: country.boundaryN,
        south: country.boundaryS,
        east: country.boundaryE,
        west: country.boundaryW,
      };
      const center = {
        lat: (country.boundaryN + country.boundaryS) / 2,
        lng: (country.boundaryW + country.boundaryE) / 2,
      };

      map.setOptions({ maxZoom: MapZoom.administrative.max });
      map.panTo(center);
      map.fitBounds(boundary, 64);
    }

    previousMap.current = map;
  }, [map, filters.mapStyle, filters.mapType, filters.selectedContinent, country]);

  return null;
}

export default MapCameraControl;
