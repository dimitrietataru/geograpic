import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import TuneIcon from '@mui/icons-material/Tune';
import { Box, Divider, Grow, IconButton, Paper, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { MapControl } from '@vis.gl/react-google-maps';
import { useState } from 'react';
import { useExploreFilters } from '../../../../../hooks/filters/useExploreFilters';
import { useAppTheme } from '../../../../../theme/hooks/useAppTheme';
import { useMapTranslations } from '../../../../../translations/useAppTranslations';
import type { CapitalPinDisplay, CountryPinDisplay } from '../../../../../types/geo/PinDisplay';
import type { PinLabel } from '../../../../../types/geo/PinLabel';
import type { PinOverlap } from '../../../../../types/geo/PinOverlap';
import type { MapPinControlProps } from '../types';

function MapPinContinentControl({ position }: MapPinControlProps) {
  const [t] = useMapTranslations();
  const { filters, setFilters } = useExploreFilters();
  const { theme } = useAppTheme();
  const [isOpen, setIsOpen] = useState(false);

  const timeout = { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen };
  const easing = theme.transitions.easing.sharp;

  const onCountryDisplayToggle = (_event: React.MouseEvent<HTMLElement>, value: CountryPinDisplay | null): void => {
    if (value !== null) {
      setFilters({ ...filters, countryPinDisplay: value }, { replace: true });
    }
  };

  const onCountryLabelToggle = (_event: React.MouseEvent<HTMLElement>, value: PinLabel | null): void => {
    if (value !== null) {
      setFilters({ ...filters, countryPinLabel: value }, { replace: true });
    }
  };

  const onCountryOverlapToggle = (_event: React.MouseEvent<HTMLElement>, value: PinOverlap | null): void => {
    if (value !== null) {
      setFilters({ ...filters, countryPinOverlap: value }, { replace: true });
    }
  };

  const onCapitalDisplayToggle = (_event: React.MouseEvent<HTMLElement>, value: CapitalPinDisplay | null): void => {
    if (value !== null) {
      setFilters({ ...filters, capitalPinDisplay: value }, { replace: true });
    }
  };

  const onCapitalLabelToggle = (_event: React.MouseEvent<HTMLElement>, value: PinLabel | null): void => {
    if (value !== null) {
      setFilters({ ...filters, capitalPinLabel: value }, { replace: true });
    }
  };

  const onCapitalOverlapToggle = (_event: React.MouseEvent<HTMLElement>, value: PinOverlap | null): void => {
    if (value !== null) {
      setFilters({ ...filters, capitalPinOverlap: value }, { replace: true });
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
              <Typography variant="subtitle2">{t('map.pin.title.country')}</Typography>

              <Typography variant="caption" color="text.secondary">
                {t('map.pin.subtitle.display')}
              </Typography>
              <ToggleButtonGroup
                value={filters.countryPinDisplay}
                onChange={onCountryDisplayToggle}
                aria-label={t('map.pin.subtitle.display')}
                exclusive
                size="small"
                fullWidth
                sx={{ display: 'grid', gridAutoFlow: 'column', gridAutoColumns: '1fr', whiteSpace: 'nowrap' }}
              >
                <ToggleButton value="Icon">{t('map.pin.display.icon')}</ToggleButton>
                <ToggleButton value="Label">{t('map.pin.display.label')}</ToggleButton>
                <ToggleButton value="Mixed">{t('map.pin.display.mixed')}</ToggleButton>
              </ToggleButtonGroup>

              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ opacity: filters.countryPinDisplay === 'Icon' ? 0.5 : 1 }}
              >
                {t('map.pin.subtitle.label')}
              </Typography>
              <ToggleButtonGroup
                value={filters.countryPinLabel}
                onChange={onCountryLabelToggle}
                aria-label={t('map.pin.subtitle.label')}
                disabled={filters.countryPinDisplay === 'Icon'}
                exclusive
                size="small"
                fullWidth
                sx={{ display: 'grid', gridAutoFlow: 'column', gridAutoColumns: '1fr', whiteSpace: 'nowrap' }}
              >
                <ToggleButton value="Code">{t('map.pin.label.code')}</ToggleButton>
                <ToggleButton value="Name">{t('map.pin.label.name')}</ToggleButton>
              </ToggleButtonGroup>

              <Typography variant="caption" color="text.secondary">
                {t('map.pin.subtitle.overlap')}
              </Typography>
              <ToggleButtonGroup
                value={filters.countryPinOverlap}
                onChange={onCountryOverlapToggle}
                aria-label={t('map.pin.subtitle.overlap')}
                exclusive
                size="small"
                fullWidth
                sx={{ display: 'grid', gridAutoFlow: 'column', gridAutoColumns: '1fr', whiteSpace: 'nowrap' }}
              >
                <ToggleButton value="Always">{t('map.pin.overlap.always')}</ToggleButton>
                <ToggleButton value="Priority">{t('map.pin.overlap.priority')}</ToggleButton>
              </ToggleButtonGroup>
            </Box>

            <Divider variant="middle" />

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Typography variant="subtitle2">{t('map.pin.title.capital')}</Typography>

              <Typography variant="caption" color="text.secondary">
                {t('map.pin.subtitle.display')}
              </Typography>
              <ToggleButtonGroup
                value={filters.capitalPinDisplay}
                onChange={onCapitalDisplayToggle}
                aria-label={t('map.pin.subtitle.display')}
                exclusive
                size="small"
                fullWidth
                sx={{ display: 'grid', gridAutoFlow: 'column', gridAutoColumns: '1fr', whiteSpace: 'nowrap' }}
              >
                <ToggleButton value="Icon">{t('map.pin.display.icon')}</ToggleButton>
                <ToggleButton value="Mixed">{t('map.pin.display.mixed')}</ToggleButton>
              </ToggleButtonGroup>

              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ opacity: filters.capitalPinDisplay === 'Icon' ? 0.5 : 1 }}
              >
                {t('map.pin.subtitle.label')}
              </Typography>
              <ToggleButtonGroup
                value={filters.capitalPinLabel}
                onChange={onCapitalLabelToggle}
                aria-label={t('map.pin.subtitle.label')}
                disabled={filters.capitalPinDisplay === 'Icon'}
                exclusive
                size="small"
                fullWidth
                sx={{ display: 'grid', gridAutoFlow: 'column', gridAutoColumns: '1fr', whiteSpace: 'nowrap' }}
              >
                <ToggleButton value="Code">{t('map.pin.label.code')}</ToggleButton>
                <ToggleButton value="Name">{t('map.pin.label.name')}</ToggleButton>
              </ToggleButtonGroup>

              <Typography variant="caption" color="text.secondary">
                {t('map.pin.subtitle.overlap')}
              </Typography>
              <ToggleButtonGroup
                value={filters.capitalPinOverlap}
                onChange={onCapitalOverlapToggle}
                aria-label={t('map.pin.subtitle.overlap')}
                exclusive
                size="small"
                fullWidth
                sx={{ display: 'grid', gridAutoFlow: 'column', gridAutoColumns: '1fr', whiteSpace: 'nowrap' }}
              >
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

export default MapPinContinentControl;
