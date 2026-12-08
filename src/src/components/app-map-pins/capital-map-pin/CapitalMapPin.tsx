import { AdvancedMarker, CollisionBehavior } from '@vis.gl/react-google-maps';
import { useMemo, useState } from 'react';
import { MapPriority } from '../../../constants/geo/map-priority';
import CapitalIconPin from './capital-icon-pin';
import CapitalLabelPin from './capital-label-pin';
import CapitalMixedPin from './capital-mixed-pin';
import type { CapitalMapPinProps } from './types';

function CapitalMapPin(props: CapitalMapPinProps) {
  const [isHovered, setIsHovered] = useState(false);

  const { lat, lng } = props.position;
  const position = useMemo(() => ({ lat, lng }), [lat, lng]);

  const appCollisionBehavior =
    props.overlap === 'Priority' ? CollisionBehavior.OPTIONAL_AND_HIDES_LOWER_PRIORITY : CollisionBehavior.REQUIRED;

  return (
    <AdvancedMarker
      position={position}
      collisionBehavior={appCollisionBehavior}
      zIndex={isHovered ? MapPriority.highlightedCapital : props.priority}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {props.display === 'Icon' && <CapitalIconPin name={props.name} isHighlighted={isHovered} />}
      {props.display === 'Label' && <CapitalLabelPin name={props.name} isHighlighted={isHovered} />}
      {props.display === 'Mixt' && <CapitalMixedPin name={props.name} isHighlighted={isHovered} />}
    </AdvancedMarker>
  );
}

export default CapitalMapPin;
