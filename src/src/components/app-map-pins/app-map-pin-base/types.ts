import type { Theme } from '@mui/material/styles';

export interface AppMapPinBaseProps {
  variant: 'small' | 'large' | 'round';
  color: (theme: Theme) => string;
}
