import { Button } from '@mui/material';
import { ControlPosition, MapControl, useMap } from '@vis.gl/react-google-maps';
import { useEffect, useMemo, useState } from 'react';
import PlaceMapPin from '../../../../components/app-map-pins/place-map-pin/PlaceMapPin';
import { MapPriority } from '../../../../constants/geo/map-priority';
import { MapZoom } from '../../../../constants/geo/map-zoom';
import { useAppDispatch, useAppSelector } from '../../../../store';
import { getPlacesSelector } from '../../../../store/selectors/place-selector';
import { fetchPlaces } from '../../../../store/thunks/place-thunks';
import { useMapTranslations } from '../../../../translations/useAppTranslations';
import { PlaceFeature } from '../../../../types/enums/PlaceFeature';
import { SortDirection } from '../../../../types/enums/SortDirection';
import type { MapBounds } from '../../../../types/geo/MapBounds';
import MapPinTravelControl from '../../controls/map-pin-controls/map-pin-travel-control';
import { useExploreFilters } from '../../../../hooks/filters/useExploreFilters';
import SmartTravelPlaces from './SmartTravelPlaces';
import TravelPlaces from './TravelPlaces';

function TravelLayer() {
  const [t] = useMapTranslations();
  const map = useMap();
  const dispatch = useAppDispatch();

  const { filters } = useExploreFilters();
  const places = useAppSelector(getPlacesSelector);
  const landmarks = useMemo(
    () => places.filter(p => (p.feature & PlaceFeature.Landmark) !== 0 || true).slice(0, 100),
    [places],
  );

  const [zoom, setZoom] = useState(() => map?.getZoom() ?? MapZoom.default);

  useEffect(() => {
    if (!map) {
      return;
    }

    const zoomListener = map.addListener('zoom_changed', () => {
      setZoom(map.getZoom() ?? MapZoom.default);
    });

    return () => {
      zoomListener.remove();
    };
  }, [map]);

  // Best-rated first: keep a place only if its round 32px pin (plus a 2px gap) doesn't overlap a kept one.
  const visibleLandmarks = useMemo(() => {
    const projection = map?.getProjection();
    if (!projection) {
      return [];
    }

    const scale = 2 ** zoom;
    const kept: { x: number; y: number }[] = [];

    return landmarks.filter(place => {
      const point = projection.fromLatLngToPoint({ lat: place.pointLat, lng: place.pointLng });
      if (!point) {
        return false;
      }

      const x = point.x * scale;
      const y = point.y * scale;
      if (kept.some(k => Math.hypot(k.x - x, k.y - y) < 32)) {
        return false;
      }

      kept.push({ x, y });
      return true;
    });
  }, [map, zoom, landmarks]);

  const [bounds, setBounds] = useState<MapBounds | null>(null);

  useEffect(() => {
    if (!bounds) {
      return;
    }

    void dispatch(
      fetchPlaces({
        page: 1,
        size: 100,
        sortBy: 'globalRating',
        sortDirection: SortDirection.Descending,
        filter: { ...bounds },
      }),
    );
  }, [dispatch, bounds]);

  useEffect(() => {
    void dispatch(fetchPlaces({ sortBy: 'globalRating', sortDirection: SortDirection.Descending, filter: {} }));
  }, [dispatch]);

  useEffect(() => {
    if (!map) {
      return;
    }

    let timeout: ReturnType<typeof setTimeout> | undefined;

    const boundsListener = map.addListener('bounds_changed', () => {
      setBounds(null);
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        setBounds(map.getBounds()?.toJSON() ?? null);
      }, 2000);
    });

    return () => {
      clearTimeout(timeout);
      boundsListener.remove();
    };
  }, [map]);

  const onSearchArea = (): void => {
    if (!bounds) {
      return;
    }

    void dispatch(
      fetchPlaces({
        page: 1,
        size: 100,
        sortBy: 'globalRating',
        sortDirection: SortDirection.Descending,
        filter: { ...bounds },
      }),
    );
    setBounds(null);
  };

  return (
    <>
      {filters.travelPinOverlap === 'Smart' && <SmartTravelPlaces />}
      {filters.travelPinOverlap !== 'Smart' && <TravelPlaces places={places} overlap={filters.travelPinOverlap} />}

      <MapPinTravelControl position={ControlPosition.TOP_RIGHT} />
      {bounds && (
        <MapControl position={ControlPosition.TOP_CENTER}>
          <Button variant="contained" size="small" onClick={onSearchArea} sx={{ m: 1.25, boxShadow: 2 }}>
            {t('map.travel.searchArea')}
          </Button>
        </MapControl>
      )}
      {/* {visibleLandmarks.map((place, index) => (
        <PlaceMapPin
          key={place.id}
          place={place}
          priority={MapPriority.place + visibleLandmarks.length - index}
          pinOverlap={filters.travelPinOverlap}
        />
      ))} */}
    </>
  );
}

export default TravelLayer;
