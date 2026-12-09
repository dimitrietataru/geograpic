import AdjustIcon from '@mui/icons-material/Adjust';
import { Box, Typography } from '@mui/material';
import type { CapitalIconPinProps } from './types';

function CapitalIconPin({ city, isHighlighted }: CapitalIconPinProps) {
  return (
    <Box
      sx={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'row',
      }}
    >
      <AdjustIcon
        sx={{
          fontSize: 12,
          transform: isHighlighted ? 'scale(1.25)' : 'none',
          color: theme => theme.palette.pin.capital.icon,
          '& path': {
            stroke: theme => theme.palette.pin.capital.border,
            strokeWidth: 3,
            paintOrder: 'stroke',
          },
        }}
      />
      {isHighlighted && (
        <Typography
          variant="mapPin3"
          sx={[
            { position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', whiteSpace: 'nowrap' },
            {
              color: theme => theme.palette.pin.capital.text,
              WebkitTextStroke: theme => `4px ${theme.palette.pin.capital.textBorder}`,
              paintOrder: 'stroke fill',
            },
          ]}
        >
          {city.name}
        </Typography>
      )}
    </Box>
  );
}

export default CapitalIconPin;
