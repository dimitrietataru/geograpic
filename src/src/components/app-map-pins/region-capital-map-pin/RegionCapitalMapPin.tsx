import { AdvancedMarker, CollisionBehavior } from '@vis.gl/react-google-maps';
import { useMemo, useState } from 'react';
import { MapPriority } from '../../../constants/geo/map-priority';
import RegionCapitalIconPin from './region-capital-icon-pin';
import RegionCapitalMixedPin from './region-capital-mixed-pin';
import type { RegionCapitalMapPinProps } from './types';

function RegionCapitalMapPin(props: RegionCapitalMapPinProps) {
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
      zIndex={isHovered ? MapPriority.highlightedRegionCapital : priority}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {pinDisplay === 'Icon' && <RegionCapitalIconPin city={city} isHighlighted={isHovered} />}
      {pinDisplay === 'Mixed' && <RegionCapitalMixedPin city={city} labelType={pinLabel} isHighlighted={isHovered} />}
    </AdvancedMarker>
  );
}

export default RegionCapitalMapPin;
