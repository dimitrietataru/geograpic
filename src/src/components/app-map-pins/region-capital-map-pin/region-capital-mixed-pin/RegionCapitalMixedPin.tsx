import CircleIcon from '@mui/icons-material/Circle';
import { Box, Typography } from '@mui/material';
import type { RegionCapitalMixedPinProps } from './types';

function RegionCapitalMixedPin({ city, labelType, isHighlighted }: RegionCapitalMixedPinProps) {
  return (
    <Box sx={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
      <CircleIcon
        sx={{
          fontSize: '0.875em',
          transform: isHighlighted ? 'scale(1.25)' : 'none',
          color: theme => theme.palette.pin.capital.icon,
          '& path': {
            stroke: theme => theme.palette.pin.capital.border,
            strokeWidth: 2,
            paintOrder: 'stroke',
          },
        }}
      />
      <Typography
        variant="mapPinRegionCapital"
        sx={[
          {
            position: 'absolute',
            left: '50%',
            bottom: '125%',
            transform: 'translateX(-50%)',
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

export default RegionCapitalMixedPin;
