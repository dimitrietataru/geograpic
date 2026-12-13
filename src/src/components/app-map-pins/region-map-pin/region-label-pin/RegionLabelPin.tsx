import { Box, Chip } from '@mui/material';
import AppMapPinBase from '../../app-map-pin-base';
import type { RegionLabelPinProps } from './types';

function RegionLabelPin({ region, labelType, isHighlighted }: RegionLabelPinProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Chip
        label={isHighlighted || labelType !== 'Code' ? region.name : region.codeShort}
        size={isHighlighted ? 'medium' : 'small'}
        variant="filled"

        color="primary"
        sx={{
          typography: 'mapPinRegion',
          boxShadow: 1,
          border: 1,
          backgroundColor: theme => theme.palette.pin.country.background,
          borderColor: theme => theme.palette.pin.country.border,
          color: theme => theme.palette.pin.country.text,
          '& .MuiChip-label': { whiteSpace: 'nowrap', px: 1 },
        }}
      />
      <AppMapPinBase variant="small" color={theme => theme.palette.pin.country.background} />
    </Box>
  );
}

export default RegionLabelPin;
