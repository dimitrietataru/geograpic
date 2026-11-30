import { Box } from '@mui/material';
import { MapControl, useMap } from '@vis.gl/react-google-maps';
import { useEffect, useState } from 'react';
import { useMapTranslations } from '../../../../translations/useAppTranslations';
import type { MapZoomControlProps } from './types';

function MapZoomControl({ position }: MapZoomControlProps) {
  const [t] = useMapTranslations();
  const map = useMap();
  const [zoom, setZoom] = useState<number>();

  useEffect(() => {
    if (!map) {
      return;
    }

    const onZoomChange = map.addListener('zoom_changed', () => setZoom(map.getZoom()));

    return () => {
      onZoomChange.remove();
    };
  }, [map]);

  const currentZoom = zoom ?? map?.getZoom();

  if (currentZoom === undefined) {
    return null;
  }

  return (
    <MapControl position={position}>
      <Box
        sx={{
          m: 1,
          px: 1,
          py: 0.5,
          borderRadius: 1,
          boxShadow: 1,
          bgcolor: 'background.paper',
          typography: 'body2',
        }}
      >
        {t('map.zoom')}: {currentZoom.toFixed(2)}
      </Box>
    </MapControl>
  );
}

export default MapZoomControl;
