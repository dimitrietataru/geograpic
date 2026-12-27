import { ControlPosition } from '@vis.gl/react-google-maps';
import { useEffect, useState } from 'react';
import { WORLD_BOUNDS } from '../../../../constants/geo/map-bounds';
import { useExploreFilters } from '../../../../hooks/filters/useExploreFilters';
import { useAppDispatch, useAppSelector } from '../../../../store';
import { getPlacesSelector } from '../../../../store/selectors/place-selector';
import { fetchMapPlaces } from '../../../../store/thunks/place-thunks';
import type { MapBounds } from '../../../../types/geo/MapBounds';
import MapAreaSearchControl from '../../controls/map-area-search-control';
import MapPinTravelControl from '../../controls/map-pin-controls/map-pin-travel-control';
import MapTravelFiltersControl from '../../controls/map-travel-filters-control';
import SmartTravelPlaces from './SmartTravelPlaces';
import TravelPlaces from './TravelPlaces';

const SIZE: number = 50;

function TravelLayer() {
  const dispatch = useAppDispatch();

  const { filters } = useExploreFilters();
  const places = useAppSelector(getPlacesSelector);
  const [bounds, setBounds] = useState<MapBounds>(WORLD_BOUNDS);

  useEffect(() => {
    void dispatch(fetchMapPlaces(SIZE, bounds, filters.travelFeature));
  }, [dispatch, bounds, filters.travelFeature]);

  const onSearchArea = (searchBounds: MapBounds): void => {
    setBounds(searchBounds);
  };

  return (
    <>
      {filters.travelPinOverlap === 'Smart' && <SmartTravelPlaces places={places} overlap={filters.travelPinOverlap} />}
      {filters.travelPinOverlap !== 'Smart' && <TravelPlaces places={places} overlap={filters.travelPinOverlap} />}

      <MapTravelFiltersControl position={ControlPosition.TOP_LEFT} />
      <MapPinTravelControl position={ControlPosition.TOP_RIGHT} />
      <MapAreaSearchControl position={ControlPosition.TOP_CENTER} onSearchArea={onSearchArea} />
    </>
  );
}

export default TravelLayer;
