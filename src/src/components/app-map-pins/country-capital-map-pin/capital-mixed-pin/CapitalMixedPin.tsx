import AdjustIcon from '@mui/icons-material/Adjust';
import { Box, Typography } from '@mui/material';
import type { CapitalMixedPinProps } from './types';

function CapitalMixedPin({ city, labelType, isHighlighted }: CapitalMixedPinProps) {
  return (
    <Box sx={{ position: 'relative', display: 'flex', flexDirection: 'row' }}>
      <AdjustIcon
        sx={{
          fontSize: '1em',
          transform: isHighlighted ? 'scale(1.25)' : 'none',
          color: theme => theme.palette.pin.capital.icon,
          '& path': {
            stroke: theme => theme.palette.pin.capital.border,
            strokeWidth: 3,
            paintOrder: 'stroke',
          },
        }}
      />
      <Typography
        variant="mapPinCapital"
        sx={[
          {
            position: 'absolute',
            left: 'calc(1em + 4px)',
            top: '50%',
            transform: 'translateY(-50%)',
            whiteSpace: 'nowrap',
          },
          {
            color: theme => theme.palette.pin.capital.text,
            WebkitTextStroke: theme => `4px ${theme.palette.pin.capital.textBorder}`,
            paintOrder: 'stroke fill',
          },
        ]}
      >
        {isHighlighted || labelType !== 'Code' ? city.name : city.code.slice(2)}
      </Typography>
    </Box>
  );
}

export default CapitalMixedPin;
