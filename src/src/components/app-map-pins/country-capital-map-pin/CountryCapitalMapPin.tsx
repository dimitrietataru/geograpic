import { AdvancedMarker, CollisionBehavior } from '@vis.gl/react-google-maps';
import { useMemo, useState } from 'react';
import { MapPriority } from '../../../constants/geo/map-priority';
import CapitalIconPin from './capital-icon-pin';
import CapitalLabelPin from './capital-label-pin';
import CapitalMixedPin from './capital-mixed-pin';
import type { CountryCapitalMapPinProps } from './types';

function CountryCapitalMapPin(props: CountryCapitalMapPinProps) {
  const { city, priority, pinDisplay, pinLabel, pinOverlap } = props;

  const { pointLat: lat, pointLng: lng } = city;
  const position = useMemo(() => ({ lat, lng }), [lat, lng]);

  const [isHovered, setIsHovered] = useState(false);

  const appCollisionBehavior =
    pinOverlap === 'Priority' ? CollisionBehavior.OPTIONAL_AND_HIDES_LOWER_PRIORITY : CollisionBehavior.REQUIRED;

  return (
    <AdvancedMarker
      position={position}
      anchorTop="round(-50%, 1px)"
      collisionBehavior={appCollisionBehavior}
      zIndex={isHovered ? MapPriority.highlightedCapital : priority}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {pinDisplay === 'Icon' && <CapitalIconPin city={city} isHighlighted={isHovered} />}
      {pinDisplay === 'Label' && <CapitalLabelPin city={city} labelType={pinLabel} isHighlighted={isHovered} />}
      {pinDisplay === 'Mixt' && <CapitalMixedPin city={city} labelType={pinLabel} isHighlighted={isHovered} />}
    </AdvancedMarker>
  );
}

export default CountryCapitalMapPin;
