import { Box, Chip } from '@mui/material';
import AppMapPinBase from '../../app-map-pin-base';
import type { CountryIconPinProps } from './types';

function CountryIconPin({ country, isHighlighted }: CountryIconPinProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Chip
        icon={<span className={`fi fis fi-${country.code.toLowerCase()}`} />}
        label={isHighlighted ? country.name : undefined}
        size={isHighlighted ? 'medium' : 'small'}
        variant="filled"
        sx={{
          typography: 'mapPinCountry',
          boxShadow: 1,
          border: 1,
          backgroundColor: theme => theme.palette.pin.country.background,
          borderColor: theme => theme.palette.pin.country.border,
          color: theme => theme.palette.pin.country.text,
          '& .MuiChip-icon': {
            fontSize: isHighlighted ? '2em' : '1.5em',
            ml: isHighlighted ? 0.375 : 0.25,
            mr: isHighlighted ? 0 : 0.25,
            height: '1em',
            border: 1,
            borderRadius: '50%',
            borderColor: theme => theme.palette.pin.country.border,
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
      <AppMapPinBase variant="small" color={theme => theme.palette.pin.country.border} />
    </Box>
  );
}

export default CountryIconPin;
