import { Box, Chip, Typography } from '@mui/material';
import { AdvancedMarker, CollisionBehavior, InfoWindow, useAdvancedMarkerRef } from '@vis.gl/react-google-maps';
import { useMemo, useState } from 'react';
import { MapPriority } from '../../../constants/geo/map-priority';
import type { CountryMapPinProps } from './types';

function CountryMapPin(props: CountryMapPinProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [isHovered, setIsHovered] = useState(false);
  const isHighlighted = useMemo(() => props.isInfoOpen || isHovered, [props.isInfoOpen, isHovered]);

  const { lat, lng } = props.position;
  const position = useMemo(() => ({ lat, lng }), [lat, lng]);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={position}
        collisionBehavior={CollisionBehavior.REQUIRED}
        zIndex={isHighlighted ? MapPriority.highlightedCountry : props.priority}
        onClick={props.onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }}>
          <Chip
            label={isHighlighted && <Typography variant="mapPin2">{props.name}</Typography>}
            icon={<span className={`fi fis fi-${props.code.toLowerCase()}`} />}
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
      {props.isInfoOpen && (
        <InfoWindow
          anchor={marker}
          onClose={props.onInfoClose}
          headerContent={<Box sx={{ color: 'black' }}>{props.name}</Box>}
        >
          <Box sx={{ typography: 'body2' }}>{props.name}</Box>
        </InfoWindow>
      )}
    </>
  );
}

export default CountryMapPin;
