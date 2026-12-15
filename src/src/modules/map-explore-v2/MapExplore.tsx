import { Box } from '@mui/material';
import type { MapCameraChangedEvent } from '@vis.gl/react-google-maps';
import { ControlPosition } from '@vis.gl/react-google-maps';
import { useEffect, useState } from 'react';
import AppMap from '../../components/app-mapp-cloud';
import { getGoogleMapsMapId, getGoogleMapsMapIdAdmin } from '../../config';
import { WORLD_BOUNDS } from '../../constants/geo/map-bounds';
import { WORLD_CENTER } from '../../constants/geo/map-centers';
import { MapZoom } from '../../constants/geo/map-zoom';
import { useExploreFilters } from '../../hooks/filters/useExploreFilters';
import { useAppDispatch, useAppSelector } from '../../store';
import { getCountryByCodeSelector } from '../../store/selectors/country-selector';
import { fetchAllCapitals, fetchCountryCities } from '../../store/thunks/city-thunks';
import { fetchAllContinents } from '../../store/thunks/continent-thunks';
import { fetchAllCountries } from '../../store/thunks/country-thunks';
import { fetchCountryRegions } from '../../store/thunks/region-thunks';
import MapBreadcrumbs from '../map-explore/map-breadcrumbs';
import MapCameraControl from './controls/map-camera-control';
import MapStyleControl from './controls/map-style-control';
import AdministrativeLayer from './layers/administrative-layer';
import TravelLayer from './layers/travel-layer';

function MapExplore() {
  const { filters } = useExploreFilters();
  const dispatch = useAppDispatch();
  const mapId = filters.mapStyle === 'Administrative' ? getGoogleMapsMapIdAdmin() : getGoogleMapsMapId();
  const countryId = useAppSelector(getCountryByCodeSelector(filters.selectedCountry))?.id;

  useEffect(() => {
    void dispatch(fetchAllContinents());
    void dispatch(fetchAllCountries());
    void dispatch(fetchAllCapitals());
  }, [dispatch]);

  useEffect(() => {
    if (countryId) {
      void dispatch(fetchCountryCities(countryId));
      void dispatch(fetchCountryRegions(countryId));
    }
  }, [dispatch, countryId]);

  const [zoom, setZoom] = useState<number>(MapZoom.default);

  const onZoomChange = (event: MapCameraChangedEvent): void => {
    setZoom(event.detail.zoom);
  };

  return (
    <Box
      sx={[
        { height: '100%', width: '100%', minHeight: 0, minWidth: 0 },
        { display: 'flex', flexDirection: 'column', gap: 0.5 },
      ]}
    >
      <MapBreadcrumbs />
      <AppMap
        mapId={mapId}
        defaultCenter={WORLD_CENTER}
        restriction={{ latLngBounds: WORLD_BOUNDS, strictBounds: true }}
        defaultZoom={zoom}
        minZoom={MapZoom.min}
        maxZoom={MapZoom.max}
        isFractionalZoomEnabled={true}
        onZoomChanged={onZoomChange}
      >
        <MapStyleControl position={ControlPosition.LEFT_BOTTOM} />
        <MapCameraControl />
        {filters.mapStyle === 'Administrative' && <AdministrativeLayer />}
        {filters.mapStyle === 'Travel' && <TravelLayer />}
      </AppMap>
    </Box>
  );
}

export default MapExplore;
