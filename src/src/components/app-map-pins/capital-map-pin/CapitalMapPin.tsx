import AdjustIcon from '@mui/icons-material/Adjust';
import { Box, Typography } from '@mui/material';
import { AdvancedMarker, CollisionBehavior } from '@vis.gl/react-google-maps';
import { useMemo, useState } from 'react';
import { MapPriority } from '../../../constants/geo/map-priority';
import type { CapitalMapPinProps } from './types';

function CapitalMapPin(props: CapitalMapPinProps) {
  const [isHovered, setIsHovered] = useState(false);

  const { lat, lng } = props.position;
  const position = useMemo(() => ({ lat, lng }), [lat, lng]);

  return (
    <AdvancedMarker
      position={position}
      collisionBehavior={CollisionBehavior.REQUIRED}
      zIndex={isHovered ? MapPriority.highlightedCapital : props.priority}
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
        <AdjustIcon
          sx={{
            fontSize: 10,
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
              { position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', whiteSpace: 'nowrap' },
              {
                color: theme => theme.palette.pin.capital.text,
                WebkitTextStroke: theme => `4px ${theme.palette.pin.capital.textBorder}`,
                paintOrder: 'stroke fill',
              },
            ]}
          >
            {props.name}
          </Typography>
        )}
      </Box>
    </AdvancedMarker>
  );
}

export default CapitalMapPin;
