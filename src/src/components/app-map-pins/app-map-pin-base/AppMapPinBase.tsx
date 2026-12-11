import { Box } from '@mui/material';
import type { AppMapPinBaseProps } from './types';

function AppMapPinBase(props: AppMapPinBaseProps) {
  return (
    <>
      {props.variant === 'small' && (
        <Box
          sx={{
            width: 0,
            height: 0,
            marginTop: '-1px',
            borderLeft: '4px solid transparent',
            borderRight: '4px solid transparent',
            borderTop: '6px solid',
            borderTopColor: props.color,
          }}
        />
      )}
      {props.variant === 'large' && (
        <Box
          sx={{
            width: 0,
            height: 0,
            mt: '-1px',
            borderLeft: '6px solid transparent',
            borderRight: '6px solid transparent',
            borderTop: '8px solid',
            borderTopColor: props.color,
          }}
        />
      )}
    </>
  );
}

export default AppMapPinBase;
