import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import TuneIcon from '@mui/icons-material/Tune';
import { Box, Divider, Grow, IconButton, Paper, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { MapControl } from '@vis.gl/react-google-maps';
import { useState } from 'react';
import { useExploreFilters } from '../../../../hooks/filters/useExploreFilters';
import { useAppTheme } from '../../../../theme/hooks/useAppTheme';
import { useMapTranslations } from '../../../../translations/useAppTranslations';
import type { PinDisplay } from '../../../../types/geo/PinDisplay';
import type { PinOverlap } from '../../../../types/geo/PinOverlap';
import type { MapPinControlProps, PinSectionProps } from './types';

function PinSection({ title, display, overlap, onDisplayChange, onOverlapChange }: PinSectionProps) {
  const [t] = useMapTranslations();

  const onDisplayToggle = (_event: React.MouseEvent<HTMLElement>, value: PinDisplay | null): void => {
    if (value !== null) {
      onDisplayChange(value);
    }
  };

  const onOverlapToggle = (_event: React.MouseEvent<HTMLElement>, value: PinOverlap | null): void => {
    if (value !== null) {
      onOverlapChange(value);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
      <Typography variant="subtitle2">{title}</Typography>
      <Typography variant="caption" color="text.secondary">
        {t('map.pin.subtitle.display')}
      </Typography>
      <ToggleButtonGroup
        value={display}
        onChange={onDisplayToggle}
        exclusive
        size="small"
        fullWidth
        sx={{ display: 'grid', gridAutoFlow: 'column', gridAutoColumns: '1fr', whiteSpace: 'nowrap' }}
      >
        <ToggleButton value="Icon">{t('map.pin.display.icon')}</ToggleButton>
        <ToggleButton value="Label">{t('map.pin.display.label')}</ToggleButton>
        <ToggleButton value="Mixt">{t('map.pin.display.mixt')}</ToggleButton>
      </ToggleButtonGroup>
      <Typography variant="caption" color="text.secondary">
        {t('map.pin.subtitle.overlap')}
      </Typography>
      <ToggleButtonGroup
        value={overlap}
        onChange={onOverlapToggle}
        exclusive
        size="small"
        fullWidth
        sx={{ display: 'grid', gridAutoFlow: 'column', gridAutoColumns: '1fr', whiteSpace: 'nowrap' }}
      >
        <ToggleButton value="Always">{t('map.pin.overlap.always')}</ToggleButton>
        <ToggleButton value="Priority">{t('map.pin.overlap.priority')}</ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
}

function MapPinControl({ position }: MapPinControlProps) {
  const [t] = useMapTranslations();
  const { filters, setFilters } = useExploreFilters();
  const { theme } = useAppTheme();
  const [isOpen, setIsOpen] = useState(false);

  const timeout = { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen };
  const easing = theme.transitions.easing.sharp;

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
              { display: 'flex', flexDirection: 'column', gap: 1.5 },
              { minWidth: '250px', p: 1.5, boxShadow: 2 },
            ]}
          >
            <PinSection
              title={t('map.pin.title.country')}
              display={filters.countryPinDisplay}
              overlap={filters.countryPinOverlap}
              onDisplayChange={countryPinDisplay => setFilters({ ...filters, countryPinDisplay }, { replace: true })}
              onOverlapChange={countryPinOverlap => setFilters({ ...filters, countryPinOverlap }, { replace: true })}
            />
            <Divider variant="middle" />
            <PinSection
              title={t('map.pin.title.capital')}
              display={filters.capitalPinDisplay}
              overlap={filters.capitalPinOverlap}
              onDisplayChange={capitalPinDisplay => setFilters({ ...filters, capitalPinDisplay }, { replace: true })}
              onOverlapChange={capitalPinOverlap => setFilters({ ...filters, capitalPinOverlap }, { replace: true })}
            />
          </Paper>
        </Grow>
      </Box>
    </MapControl>
  );
}

export default MapPinControl;
