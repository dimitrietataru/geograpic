import { Box } from '@mui/material';
import { AdvancedMarker, CollisionBehavior, InfoWindow, useAdvancedMarkerRef } from '@vis.gl/react-google-maps';
import { useMemo, useState } from 'react';
import { MapPriority } from '../../../constants/geo/map-priority';
import CountryIconPin from './country-icon-pin';
import CountryLabelPin from './country-label-pin';
import CountryMixedPin from './country-mixed-pin';
import type { CountryMapPinProps } from './types';

function CountryMapPin(props: CountryMapPinProps) {
  const { country, priority, onClick, isInfoOpen, onInfoClose, pinDisplay, pinLabel, pinOverlap } = props;

  const { centerLat: lat, centerLng: lng } = country;
  const position = useMemo(() => ({ lat, lng }), [lat, lng]);

  const [markerRef, marker] = useAdvancedMarkerRef();

  const [isHovered, setIsHovered] = useState(false);
  const isHighlighted = useMemo(() => isInfoOpen || isHovered, [isInfoOpen, isHovered]);

  const appCollisionBehavior =
    pinOverlap === 'Priority' ? CollisionBehavior.OPTIONAL_AND_HIDES_LOWER_PRIORITY : CollisionBehavior.REQUIRED;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={position}
        collisionBehavior={appCollisionBehavior}
        zIndex={isHighlighted ? MapPriority.highlightedCountry : priority}
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {pinDisplay === 'Icon' && <CountryIconPin country={country} isHighlighted={isHighlighted} />}
        {pinDisplay === 'Label' && (
          <CountryLabelPin country={country} labelType={pinLabel} isHighlighted={isHighlighted} />
        )}
        {pinDisplay === 'Mixed' && (
          <CountryMixedPin country={country} labelType={pinLabel} isHighlighted={isHighlighted} />
        )}
      </AdvancedMarker>
      {isInfoOpen && (
        <InfoWindow
          anchor={marker}
          onClose={onInfoClose}
          headerContent={<Box sx={{ color: 'black' }}>{country.name}</Box>}
        >
          <Box sx={{ typography: 'body2' }}>{country.name}</Box>
        </InfoWindow>
      )}
    </>
  );
}

export default CountryMapPin;
