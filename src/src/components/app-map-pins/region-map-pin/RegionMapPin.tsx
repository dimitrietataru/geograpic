import { AdvancedMarker, CollisionBehavior } from '@vis.gl/react-google-maps';
import { useMemo, useState } from 'react';
import { MapPriority } from '../../../constants/geo/map-priority';
import RegionIconPin from './region-icon-pin';
import RegionLabelPin from './region-label-pin';
import type { RegionMapPinProps } from './types';

function RegionMapPin(props: RegionMapPinProps) {
  const { region, priority, pinDisplay, pinLabel, pinOverlap } = props;

  const { pointLat: lat, pointLng: lng } = region;
  const position = useMemo(() => ({ lat, lng }), [lat, lng]);

  const [isHovered, setIsHovered] = useState(false);

  const appCollisionBehavior =
    pinOverlap === 'Priority' ? CollisionBehavior.OPTIONAL_AND_HIDES_LOWER_PRIORITY : CollisionBehavior.REQUIRED;

  return (
    <AdvancedMarker
      position={position}
      collisionBehavior={appCollisionBehavior}
      zIndex={isHovered ? MapPriority.highlightedRegion : priority}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {pinDisplay === 'Icon' && <RegionIconPin region={region} isHighlighted={isHovered} />}
      {pinDisplay === 'Label' && <RegionLabelPin region={region} labelType={pinLabel} isHighlighted={isHovered} />}
    </AdvancedMarker>
  );
}

export default RegionMapPin;
