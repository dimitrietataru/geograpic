import CircleIcon from '@mui/icons-material/Circle';
import { Box, Typography } from '@mui/material';
import { AdvancedMarker, AdvancedMarkerAnchorPoint, CollisionBehavior } from '@vis.gl/react-google-maps';
import { useMemo, useState } from 'react';
import { MapPriority } from '../../../constants/geo/map-priority';
import type { RegionCapitalMapPinProps } from './types';

function RegionCapitalMapPin({ city, priority }: RegionCapitalMapPinProps) {
  const { pointLat: lat, pointLng: lng } = city;
  const position = useMemo(() => ({ lat, lng }), [lat, lng]);

  const [isHovered, setIsHovered] = useState(false);

  return (
    <AdvancedMarker
      position={position}
      anchorPoint={AdvancedMarkerAnchorPoint.CENTER}
      collisionBehavior={CollisionBehavior.REQUIRED}
      zIndex={isHovered ? MapPriority.highlightedRegionCapital : priority}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Box
        sx={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'row',
        }}
      >
        <CircleIcon
          sx={{
            fontSize: 8,
            transform: isHovered ? 'scale(1.25)' : 'none',
            color: theme => theme.palette.pin.capital.icon,
            '& path': {
              stroke: theme => theme.palette.pin.capital.border,
              strokeWidth: 3,
              paintOrder: 'stroke',
            },
          }}
        />
        {isHovered && (
          <Typography
            variant="mapPin3"
            sx={[
              { position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', whiteSpace: 'nowrap' },
              {
                color: theme => theme.palette.pin.capital.text,
                WebkitTextStroke: theme => `4px ${theme.palette.pin.capital.textBorder}`,
                paintOrder: 'stroke fill',
              },
            ]}
          >
            {city.name}
          </Typography>
        )}
      </Box>
    </AdvancedMarker>
  );
}

export default RegionCapitalMapPin;
