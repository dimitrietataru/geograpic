import { Box, Chip, Typography } from '@mui/material';
import { AdvancedMarker, CollisionBehavior } from '@vis.gl/react-google-maps';
import { useMemo, useState } from 'react';
import { MapPriority } from '../../../constants/geo/map-priority';
import type { RegionMapPinProps } from './types';

function RegionMapPin({ region, priority }: RegionMapPinProps) {
  const { pointLat: lat, pointLng: lng } = region;
  const position = useMemo(() => ({ lat, lng }), [lat, lng]);

  const [isHovered, setIsHovered] = useState(false);

  return (
    <AdvancedMarker
      position={position}
      collisionBehavior={CollisionBehavior.REQUIRED}
      zIndex={isHovered ? MapPriority.highlightedRegion : priority}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }}>
        <Chip
          label={<Typography variant="mapPin2">{isHovered ? region.name : region.codeShort}</Typography>}
          color="primary"
          size={isHovered ? 'medium' : 'small'}
          variant="filled"
          sx={{
            boxShadow: 1,
            border: 1,
            backgroundColor: theme => theme.palette.pin.country.background,
            borderColor: theme => theme.palette.pin.country.border,
            color: theme => theme.palette.pin.country.text,
            '& .MuiChip-label': { pb: 0.25 },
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
  );
}

export default RegionMapPin;
