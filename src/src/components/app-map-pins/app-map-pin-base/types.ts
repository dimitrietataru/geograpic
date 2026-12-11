import type { Theme } from '@mui/material/styles';

export interface AppMapPinBaseProps {
  variant: 'small' | 'large';
  color: (theme: Theme) => string;
}
