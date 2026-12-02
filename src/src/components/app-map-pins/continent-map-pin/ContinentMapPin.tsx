import { Box, Chip } from '@mui/material';
import { AdvancedMarker, CollisionBehavior } from '@vis.gl/react-google-maps';
import { useMemo } from 'react';
import { getContinentFillColor, getContinentStrokeColor } from '../../../mappers/geo/map-colors-mapper';
import type { ContinentMapPinProps } from './types';

function ContinentMapPin(props: ContinentMapPinProps) {
  const { continent, onClick } = props;

  const { centerLat: lat, centerLng: lng } = continent;
  const position = useMemo(() => ({ lat, lng }), [lat, lng]);

  return (
    <AdvancedMarker
      title={continent.name}
      position={position}
      collisionBehavior={CollisionBehavior.OPTIONAL_AND_HIDES_LOWER_PRIORITY}
      onClick={onClick}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }}>
        <Chip
          label={continent.name}
          color="primary"
          size="medium"
          variant="filled"
          sx={{
            typography: 'mapPin1',
            boxShadow: 1,
            border: 1.5,
            borderColor: theme => getContinentStrokeColor(theme, continent.code),
            backgroundColor: theme => getContinentFillColor(theme, continent.code),
          }}
        />
        <Box
          sx={{
            width: 0,
            height: 0,
            mt: '-1px',
            borderLeft: '6px solid transparent',
            borderRight: '6px solid transparent',
            borderTop: '8px solid',
            borderTopColor: theme => getContinentStrokeColor(theme, continent.code),
          }}
        />
      </Box>
    </AdvancedMarker>
  );
}

export default ContinentMapPin;
