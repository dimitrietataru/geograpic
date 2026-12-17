import { useMemo } from 'react';
import PlaceMapPin from '../../../../../components/app-map-pins/place-map-pin/PlaceMapPin';
import { MapPriority } from '../../../../../constants/geo/map-priority';
import type { TravelPlacesProps } from './types';

function TravelPlaces({ places, overlap }: TravelPlacesProps) {
  const pins = useMemo(
    () =>
      places.map((place, index) => ({
        place,
        priority: MapPriority.place + places.length - index,
      })),
    [places],
  );

  return (
    <>
      {pins.map(({ place, priority }) => (
        <PlaceMapPin key={place.id} place={place} priority={priority} pinOverlap={overlap} />
      ))}
    </>
  );
}

export default TravelPlaces;
