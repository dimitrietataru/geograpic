import AdjustIcon from '@mui/icons-material/Adjust';
import { Box } from '@mui/material';
import { AdvancedMarker, AdvancedMarkerAnchorPoint, CollisionBehavior } from '@vis.gl/react-google-maps';
import { useMemo, useState } from 'react';
import { getContinentStrokeColor } from '../../../mappers/geo/map-colors-mapper';
import type { CapitalMapPinProps } from './types';
import { MapPriority } from '../../../constants/geo/map-priority';

function CapitalMapPin(props: CapitalMapPinProps) {
  const [isHovered, setIsHovered] = useState(false);

  const { lat, lng } = props.position;
  const position = useMemo(() => ({ lat, lng }), [lat, lng]);

  return (
    <AdvancedMarker
      position={position}
      anchorPoint={AdvancedMarkerAnchorPoint.CENTER}
      collisionBehavior={CollisionBehavior.OPTIONAL_AND_HIDES_LOWER_PRIORITY}
      zIndex={isHovered ? MapPriority.hoveredCapital : props.priority}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Box
        sx={{
          position: 'relative',
          display: 'flex',
          color: theme => getContinentStrokeColor(theme, props.continentCode),
        }}
      >
        <AdjustIcon sx={{ fontSize: 12, transform: isHovered ? `scale(${16 / 12})` : 'none' }} />
        {isHovered && (
          <Box
            sx={{
              position: 'absolute',
              // left: '100%',
              // top: '50%',
              // transform: 'translateY(-50%)',
              whiteSpace: 'nowrap',
              typography: 'mapPin2',
            }}
          >
            {props.name}
          </Box>
        )}
      </Box>
    </AdvancedMarker>
  );
}

export default CapitalMapPin;
