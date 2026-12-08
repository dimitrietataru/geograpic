import { Box, Chip, Typography } from '@mui/material';
import type { CountryIconPinProps } from './types';

function CountryIconPin({ country, isHighlighted }: CountryIconPinProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }}>
      <Chip
        label={isHighlighted && <Typography variant="mapPin2">{country.name}</Typography>}
        icon={<span className={`fi fis fi-${country.code.toLowerCase()}`} />}
        color="primary"
        size={isHighlighted ? 'medium' : 'small'}
        variant="filled"
        sx={{
          boxShadow: 1,
          border: 1,
          backgroundColor: theme => theme.palette.pin.country.background,
          borderColor: theme => theme.palette.pin.country.border,
          color: theme => theme.palette.pin.country.text,
          '& .MuiChip-icon': {
            fontSize: isHighlighted ? 24 : 18,
            mx: '2px',
            border: 1,
            borderRadius: '50%',
            borderColor: theme => theme.palette.pin.country.border,
          },
          '& .MuiChip-label': {
            display: isHighlighted ? undefined : 'none',
            pl: 0.5,
            pr: 1,
          },
        }}
      />
      <Box
        sx={{
          width: 0,
          height: 0,
          marginTop: '-1px',
          borderLeft: '4px solid transparent',
          borderRight: '4px solid transparent',
          borderTop: '6px solid',
          borderTopColor: theme => theme.palette.pin.country.background,
        }}
      />
    </Box>
  );
}

export default CountryIconPin;
