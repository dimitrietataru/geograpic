import CastleOutlinedIcon from '@mui/icons-material/CastleOutlined';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import FilterListIcon from '@mui/icons-material/FilterList';
import ParkOutlinedIcon from '@mui/icons-material/ParkOutlined';
import TerrainOutlinedIcon from '@mui/icons-material/TerrainOutlined';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import { Box, Grow, IconButton, Paper, ToggleButton, ToggleButtonGroup, Tooltip, Typography } from '@mui/material';
import { MapControl } from '@vis.gl/react-google-maps';
import { useState } from 'react';
import { useExploreFilters } from '../../../../hooks/filters/useExploreFilters';
import { useAppTheme } from '../../../../theme/hooks/useAppTheme';
import { useMapTranslations } from '../../../../translations/useAppTranslations';
import { PlaceFeature } from '../../../../types/enums/PlaceFeature';
import type { MapTravelFiltersControlProps } from './types';

function MapTravelFiltersControl({ position }: MapTravelFiltersControlProps) {
  const [t] = useMapTranslations();
  const { filters, setFilters } = useExploreFilters();
  const { theme } = useAppTheme();
  const [isOpen, setIsOpen] = useState(false);

  const timeout = { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen };
  const easing = theme.transitions.easing.sharp;

  const selectedFeatures = [
    PlaceFeature.Landmark,
    PlaceFeature.Unesco,
    PlaceFeature.Peak,
    PlaceFeature.NationalPark,
  ].filter(feature => (filters.travelFeature & feature) !== PlaceFeature.None);

  const onFeatureToggle = (_event: React.MouseEvent<HTMLElement>, values: PlaceFeature[]): void => {
    const travelFeature = values.reduce((result, value) => result | value, PlaceFeature.None);
    setFilters({ ...filters, travelFeature }, { replace: true });
  };

  return (
    <MapControl position={position}>
      <Box sx={{ m: 1.25, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 1 }}>
        <Paper sx={{ boxShadow: 2 }}>
          <IconButton
            size="small"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={t('map.travel.filter.title')}
            aria-expanded={isOpen}
          >
            {isOpen ? <ExpandLessIcon fontSize="small" /> : <FilterListIcon fontSize="small" />}
          </IconButton>
        </Paper>

        <Grow in={isOpen} timeout={timeout} easing={easing} style={{ transformOrigin: 'top left' }} unmountOnExit>
          <Paper
            sx={[
              { display: 'flex', flexDirection: 'column', gap: 2.5 },
              { minWidth: '250px', p: 1.5, boxShadow: 2 },
            ]}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Typography variant="subtitle2">{t('map.travel.filter.title')}</Typography>

              <Typography variant="caption" color="text.secondary">
                {t('map.travel.filter.feature')}
              </Typography>
              <ToggleButtonGroup
                value={selectedFeatures}
                onChange={onFeatureToggle}
                aria-label={t('map.travel.filter.feature')}
                size="small"
                fullWidth
                sx={{ display: 'grid', gridAutoFlow: 'column', gridAutoColumns: '1fr' }}
              >
                <Tooltip title={t('map.travel.filter.landmark')} placement="top">
                  <ToggleButton value={PlaceFeature.Landmark} aria-label={t('map.travel.filter.landmark')}>
                    <CastleOutlinedIcon />
                  </ToggleButton>
                </Tooltip>

                <Tooltip title={t('map.travel.filter.unesco')} placement="top">
                  <ToggleButton value={PlaceFeature.Unesco} aria-label={t('map.travel.filter.unesco')}>
                    <WorkspacePremiumOutlinedIcon />
                  </ToggleButton>
                </Tooltip>

                <Tooltip title={t('map.travel.filter.peak')} placement="top">
                  <ToggleButton value={PlaceFeature.Peak} aria-label={t('map.travel.filter.peak')}>
                    <TerrainOutlinedIcon />
                  </ToggleButton>
                </Tooltip>

                <Tooltip title={t('map.travel.filter.nationalPark')} placement="top">
                  <ToggleButton value={PlaceFeature.NationalPark} aria-label={t('map.travel.filter.nationalPark')}>
                    <ParkOutlinedIcon />
                  </ToggleButton>
                </Tooltip>
              </ToggleButtonGroup>
            </Box>
          </Paper>
        </Grow>
      </Box>
    </MapControl>
  );
}

export default MapTravelFiltersControl;
