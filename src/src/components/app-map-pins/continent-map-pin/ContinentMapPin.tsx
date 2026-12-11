import { Box, Chip } from '@mui/material';
import { AdvancedMarker, CollisionBehavior } from '@vis.gl/react-google-maps';
import { useMemo } from 'react';
import { getContinentPinFillColor, getContinentPinStrokeColor } from '../../../mappers/geo/map-colors-mapper';
import type { MapPoint } from '../../../types/geo/MapPoint';
import AppMapPinBase from '../app-map-pin-base';
import type { ContinentMapPinProps } from './types';

function ContinentMapPin({ continent, onClick, onMouseEnter, onMouseLeave }: ContinentMapPinProps) {
  const { centerLat: lat, centerLng: lng } = continent;
  const position: MapPoint = useMemo(() => ({ lat, lng }), [lat, lng]);

  return (
    <AdvancedMarker
      position={position}
      collisionBehavior={CollisionBehavior.REQUIRED}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Chip
          label={continent.name}
          size="medium"
          variant="filled"
          sx={{
            typography: 'mapPinContinent',
            boxShadow: 1,
            border: 2,
            backgroundColor: theme => getContinentPinFillColor(theme, continent.code),
            borderColor: theme => getContinentPinStrokeColor(theme, continent.code),
            color: theme => theme.palette.pin.continent.text,
          }}
        />
        <AppMapPinBase variant="large" color={theme => getContinentPinStrokeColor(theme, continent.code)} />
      </Box>
    </AdvancedMarker>
  );
}

export default ContinentMapPin;
