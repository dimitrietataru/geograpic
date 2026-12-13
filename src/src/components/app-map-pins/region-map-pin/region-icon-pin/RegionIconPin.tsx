import HexagonOutlinedIcon from '@mui/icons-material/HexagonOutlined';
import { Box, Chip } from '@mui/material';
import AppMapPinBase from '../../app-map-pin-base';
import type { RegionIconPinProps } from './types';

function RegionIconPin({ region, isHighlighted }: RegionIconPinProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }}>
      <Chip
        icon={<HexagonOutlinedIcon />}
        label={isHighlighted ? region.name : undefined}
        size={isHighlighted ? 'medium' : 'small'}
        variant="filled"
        sx={{
          typography: 'mapPinRegion',
          boxShadow: 1,
          border: 1,
          backgroundColor: theme => theme.palette.pin.country.background,
          borderColor: theme => theme.palette.pin.country.border,
          color: theme => theme.palette.pin.country.text,
          '& .MuiChip-icon': {
            color: 'inherit',
            ml: isHighlighted ? 0.375 : 0.25,
            mr: isHighlighted ? 0 : 0.25,
          },
          '& .MuiChip-label': {
            display: isHighlighted ? undefined : 'none',
            whiteSpace: 'nowrap',
            pl: 0.75,
            pr: 1,
            pb: '0.15em',
          },
        }}
      />
      <AppMapPinBase variant="small" color={theme => theme.palette.pin.country.background} />
    </Box>
  );
}

export default RegionIconPin;
