import { Box, Button, FormControlLabel, Paper, Switch } from '@mui/material';
import { MapControl, useMap } from '@vis.gl/react-google-maps';
import { useEffect, useEffectEvent, useState } from 'react';
import { useMapTranslations } from '../../../../translations/useAppTranslations';
import type { MapBounds } from '../../../../types/geo/MapBounds';
import type { MapAreaSearchControlProps } from './types';

function MapAreaSearchControl({ position, onSearchArea }: MapAreaSearchControlProps) {
  const [t] = useMapTranslations();
  const map = useMap();

  const [bounds, setBounds] = useState<MapBounds | null>(null);
  const [autoSearch, setAutoSearch] = useState(false);

  // Reads the latest autoSearch and onSearchArea without re-subscribing the bounds listener.
  const onBoundsSettled = useEffectEvent((settled: MapBounds | null) => {
    if (autoSearch && settled) {
      onSearchArea(settled);
      return;
    }

    setBounds(settled);
  });

  useEffect(() => {
    if (!map) {
      return;
    }

    let timeout: ReturnType<typeof setTimeout> | undefined;

    const boundsListener = map.addListener('bounds_changed', () => {
      setBounds(null);
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        onBoundsSettled(map.getBounds()?.toJSON() ?? null);
      }, 2000);
    });

    return () => {
      clearTimeout(timeout);
      boundsListener.remove();
    };
  }, [map]);

  const onClick = (): void => {
    if (!bounds) {
      return;
    }

    onSearchArea(bounds);
    setBounds(null);
  };

  const onAutoSearchChange = (_event: React.ChangeEvent<HTMLInputElement>, checked: boolean): void => {
    setAutoSearch(checked);
  };

  return (
    <MapControl position={position}>
      <Box sx={{ m: 1.25, display: 'flex', alignItems: 'center', gap: 1 }}>
        <Button
          variant="contained"
          size="small"
          onClick={onClick}
          disabled={autoSearch || !bounds}
          sx={{ boxShadow: 2 }}
        >
          {t('map.travel.searchArea')}
        </Button>
        <Paper sx={{ px: 1.5, boxShadow: 2 }}>
          <FormControlLabel
            control={<Switch checked={autoSearch} onChange={onAutoSearchChange} size="small" />}
            label={t('map.travel.autoSearch')}
          />
        </Paper>
      </Box>
    </MapControl>
  );
}

export default MapAreaSearchControl;
