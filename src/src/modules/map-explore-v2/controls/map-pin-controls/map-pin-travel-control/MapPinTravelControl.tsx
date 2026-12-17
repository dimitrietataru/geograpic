import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import TuneIcon from '@mui/icons-material/Tune';
import { Box, Grow, IconButton, Paper, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { MapControl } from '@vis.gl/react-google-maps';
import { useState } from 'react';
import { useExploreFilters } from '../../../../../hooks/filters/useExploreFilters';
import { useAppTheme } from '../../../../../theme/hooks/useAppTheme';
import { useMapTranslations } from '../../../../../translations/useAppTranslations';
import type { TravelPinOverlap } from '../../../../../types/geo/PinOverlap';
import type { MapPinControlProps } from '../types';

function MapPinTravelControl({ position }: MapPinControlProps) {
  const [t] = useMapTranslations();
  const { filters, setFilters } = useExploreFilters();
  const { theme } = useAppTheme();
  const [isOpen, setIsOpen] = useState(false);

  const timeout = { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen };
  const easing = theme.transitions.easing.sharp;

  const onTravelOverlapToggle = (_event: React.MouseEvent<HTMLElement>, value: TravelPinOverlap | null): void => {
    if (value !== null) {
      setFilters({ ...filters, travelPinOverlap: value }, { replace: true });
    }
  };

  return (
    <MapControl position={position}>
      <Box sx={{ m: 1.25, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
        <Paper sx={{ boxShadow: 2 }}>
          <IconButton
            size="small"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={t('map.pin.settings')}
            aria-expanded={isOpen}
          >
            {isOpen ? <ExpandLessIcon fontSize="small" /> : <TuneIcon fontSize="small" />}
          </IconButton>
        </Paper>

        <Grow in={isOpen} timeout={timeout} easing={easing} style={{ transformOrigin: 'top right' }} unmountOnExit>
          <Paper
            sx={[
              { display: 'flex', flexDirection: 'column', gap: 2.5 },
              { minWidth: '250px', p: 1.5, boxShadow: 2 },
            ]}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Typography variant="subtitle2">{t('map.pin.title.place')}</Typography>

              <Typography variant="caption" color="text.secondary">
                {t('map.pin.subtitle.overlap')}
              </Typography>
              <ToggleButtonGroup
                value={filters.travelPinOverlap}
                onChange={onTravelOverlapToggle}
                aria-label={t('map.pin.subtitle.overlap')}
                exclusive
                size="small"
                fullWidth
                sx={{ display: 'grid', gridAutoFlow: 'column', gridAutoColumns: '1fr', whiteSpace: 'nowrap' }}
              >
                <ToggleButton value="Smart">{t('map.pin.overlap.smart')}</ToggleButton>
                <ToggleButton value="Always">{t('map.pin.overlap.always')}</ToggleButton>
                <ToggleButton value="Priority">{t('map.pin.overlap.priority')}</ToggleButton>
              </ToggleButtonGroup>
            </Box>
          </Paper>
        </Grow>
      </Box>
    </MapControl>
  );
}

export default MapPinTravelControl;
