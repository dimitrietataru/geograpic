import { Box, Chip, Typography } from '@mui/material';
import { AdvancedMarker, CollisionBehavior, InfoWindow, useAdvancedMarkerRef } from '@vis.gl/react-google-maps';
import { useMemo, useState } from 'react';
import { MapPriority } from '../../../constants/geo/map-priority';
import type { CountryMapPinProps } from './types';

function CountryMapPin(props: CountryMapPinProps) {
  const { country, priority, onClick, isInfoOpen, onInfoClose } = props;

  const { centerLat: lat, centerLng: lng } = country;
  const position = useMemo(() => ({ lat, lng }), [lat, lng]);

  const [markerRef, marker] = useAdvancedMarkerRef();

  const [isHovered, setIsHovered] = useState(false);
  const isHighlighted = useMemo(() => isInfoOpen || isHovered, [isInfoOpen, isHovered]);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={position}
        collisionBehavior={CollisionBehavior.REQUIRED}
        zIndex={isHighlighted ? MapPriority.highlightedCountry : priority}
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }}>
          <Chip
            label={isHighlighted && <Typography variant="mapPin2">{country.name}</Typography>}
            icon={<span className={`fi fis fi-${country.code.toLowerCase()}`} />}
            color="primary"
            size={isHighlighted ? 'medium' : 'small'}
            variant="filled"
            sx={{
              boxShadow: 1,
              border: 1,
              backgroundColor: theme => theme.palette.pin.country.background,
              borderColor: theme => theme.palette.pin.country.border,
              color: theme => theme.palette.pin.country.text,
              '& .MuiChip-icon': {
                fontSize: isHighlighted ? 24 : 18,
                mx: '2px',
                border: 1,
                borderRadius: '50%',
                borderColor: theme => theme.palette.pin.country.border,
              },
              '& .MuiChip-label': {
                display: isHighlighted ? undefined : 'none',
                pl: 0.5,
                pr: 1,
              },
            }}
          />
          <Box
            sx={{
              width: 0,
              height: 0,
              marginTop: '-1px',
              borderLeft: '4px solid transparent',
              borderRight: '4px solid transparent',
              borderTop: '6px solid',
              borderTopColor: theme => theme.palette.pin.country.background,
            }}
          />
        </Box>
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
