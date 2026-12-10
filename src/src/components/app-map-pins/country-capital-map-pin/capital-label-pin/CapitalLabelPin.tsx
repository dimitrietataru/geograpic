import { Box, Typography } from '@mui/material';
import type { CapitalLabelPinProps } from './types';

function CapitalLabelPin({ city, labelType, isHighlighted }: CapitalLabelPinProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }}>
      <Typography
        variant="mapPin3"
        sx={{
          color: theme => theme.palette.pin.capital.text,
          WebkitTextStroke: theme => `4px ${theme.palette.pin.capital.textBorder}`,
          paintOrder: 'stroke fill',
        }}
      >
        {isHighlighted || labelType !== 'Code' ? city.name : city.code.slice(2)}
      </Typography>
      {isHighlighted && (
        <Box
          sx={{
            width: 0,
            height: 0,
            marginTop: '-1px',
            borderLeft: '4px solid transparent',
            borderRight: '4px solid transparent',
            borderTop: '6px solid',
            borderTopColor: theme => theme.palette.pin.capital.text,
          }}
        />
      )}
    </Box>
  );
}

export default CapitalLabelPin;
