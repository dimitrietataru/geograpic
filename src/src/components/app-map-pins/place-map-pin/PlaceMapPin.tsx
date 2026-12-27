import { Box, Chip } from '@mui/material';
import { AdvancedMarker, CollisionBehavior } from '@vis.gl/react-google-maps';
import { useMemo, useState } from 'react';
import { MapPriority } from '../../../constants/geo/map-priority';
import AppMapPinBase from '../app-map-pin-base';
import PlacePinIcon from './place-pin-icon';
import type { PlaceMapPinProps } from './types';

function PlaceMapPin({ place, priority, pinOverlap }: PlaceMapPinProps) {
  const { pointLat: lat, pointLng: lng } = place;
  const position = useMemo(() => ({ lat, lng }), [lat, lng]);

  const [isHovered, setIsHovered] = useState(false);

  const appCollisionBehavior =
    pinOverlap === 'Priority'
      ? CollisionBehavior.OPTIONAL_AND_HIDES_LOWER_PRIORITY
      : pinOverlap === 'Smart'
        ? CollisionBehavior.REQUIRED_AND_HIDES_OPTIONAL
        : CollisionBehavior.REQUIRED;

  return (
    <AdvancedMarker
      position={position}
      collisionBehavior={appCollisionBehavior}
      zIndex={isHovered ? MapPriority.highlightedPlace : priority}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }}>
        <Chip
          className={`place-icon-${place.id}`}
          icon={<PlacePinIcon place={place} />}
          label={isHovered ? place.nameDisplay : undefined}
          size={'medium'}
          variant="filled"
          sx={{
            position: 'relative',
            zIndex: 1,
            typography: 'mapPinRegion',
            aspectRatio: isHovered ? undefined : '1',
            border: 2,
            backgroundColor: theme => theme.palette.pin.country.background,
            borderColor: theme => theme.palette.common.white, // TODO
            color: theme => theme.palette.pin.country.text,
            '& .MuiChip-icon': {
              height: '0.75em',
              width: '0.75em',
              color: 'inherit',
              ml: isHovered ? 0.5 : 0.25,
              mr: 0.25,
              //   ml: 0.375,
              //   mr: isHovered ? 0 : 0.25,
              //   mr: 0.25,
            },
            '& .MuiChip-label': {
              display: isHovered ? undefined : 'none',
              whiteSpace: 'nowrap',
              pl: 0.75,
              pr: 1,
              pb: '0.15em',
            },
          }}
        />
        <AppMapPinBase variant="round" color={theme => theme.palette.common.white} />
      </Box>
    </AdvancedMarker>
  );
}

export default PlaceMapPin;
