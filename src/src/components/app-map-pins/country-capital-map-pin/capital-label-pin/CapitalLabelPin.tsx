import { Box, Typography } from '@mui/material';
import AppMapPinBase from '../../app-map-pin-base';
import type { CapitalLabelPinProps } from './types';

function CapitalLabelPin({ city, labelType, isHighlighted }: CapitalLabelPinProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Typography
        variant="mapPinCapital"
        sx={{
          color: theme => theme.palette.pin.capital.text,
          WebkitTextStroke: theme => `4px ${theme.palette.pin.capital.textBorder}`,
          paintOrder: 'stroke fill',
        }}
      >
        {isHighlighted || labelType !== 'Code' ? city.name : city.code.slice(2)}
      </Typography>
      {isHighlighted && <AppMapPinBase variant="small" color={theme => theme.palette.pin.capital.text} />}
    </Box>
  );
}

export default CapitalLabelPin;
