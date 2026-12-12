import { Box, Chip } from '@mui/material';
import AppMapPinBase from '../../app-map-pin-base';
import type { CountryLabelPinProps } from './types';

function CountryLabelPin({ country, labelType, isHighlighted }: CountryLabelPinProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Chip
        label={isHighlighted || labelType !== 'Code' ? country.name : country.code}
        size={isHighlighted ? 'medium' : 'small'}
        variant="filled"
        sx={{
          typography: 'mapPinCountry',
          boxShadow: 1,
          border: 1,
          backgroundColor: theme => theme.palette.pin.country.background,
          borderColor: theme => theme.palette.pin.country.border,
          color: theme => theme.palette.pin.country.text,
          '& .MuiChip-label': { whiteSpace: 'nowrap', px: 1, pb: '0.15em' },
        }}
      />
      <AppMapPinBase variant="small" color={theme => theme.palette.pin.country.border} />
    </Box>
  );
}

export default CountryLabelPin;
