import { Box, Chip, Typography } from '@mui/material';
import type { CountryLabelPinProps } from './types';

function CountryLabelPin({ country, labelType, isHighlighted }: CountryLabelPinProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }}>
      <Chip
        label={
          <Typography variant="mapPin2">
            {isHighlighted || labelType !== 'Code' ? country.name : country.code}
          </Typography>
        }
        color="primary"
        size={isHighlighted ? 'medium' : 'small'}
        variant="filled"
        sx={{
          boxShadow: 1,
          border: 1,
          backgroundColor: theme => theme.palette.pin.country.background,
          borderColor: theme => theme.palette.pin.country.border,
          color: theme => theme.palette.pin.country.text,
          '& .MuiChip-label': { pb: 0.25 },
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

export default CountryLabelPin;
