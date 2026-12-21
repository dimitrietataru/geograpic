import { useMap } from '@vis.gl/react-google-maps';
import { useEffect, useMemo, useState } from 'react';
import PlaceMapPin from '../../../../../components/app-map-pins/place-map-pin/PlaceMapPin';
import { MapPriority } from '../../../../../constants/geo/map-priority';
import { MapZoom } from '../../../../../constants/geo/map-zoom';
import type { SmartTravelPlacesProps } from './types';

const PIN_SIZE = 32;

function SmartTravelPlaces({ places, overlap }: SmartTravelPlacesProps) {
  const map = useMap();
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

  const visiblePlaces = useMemo(() => {
    const projection = map?.getProjection();
    if (!projection) {
      return [];
    }

    const scale = 2 ** zoom;
    const visiblePoints: { x: number; y: number }[] = [];

    return places.filter(place => {
      const point = projection.fromLatLngToPoint({ lat: place.pointLat, lng: place.pointLng });
      if (!point) {
        return false;
      }

      const x = point.x * scale;
      const y = point.y * scale;
      if (visiblePoints.some(k => Math.hypot(k.x - x, k.y - y) < PIN_SIZE * 0.8)) {
        return false;
      }

      visiblePoints.push({ x, y });
      return true;
    });
  }, [map, zoom, places]);

  const pins = useMemo(
    () =>
      visiblePlaces.map((place, index) => ({
        place,
        priority: MapPriority.place + visiblePlaces.length - index,
      })),
    [visiblePlaces],
  );

  return (
    <>
      {pins.map(({ place, priority }) => (
        <PlaceMapPin key={place.id} place={place} priority={priority} pinOverlap={overlap} />
      ))}
    </>
  );
}

export default SmartTravelPlaces;
