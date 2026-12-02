import type { Palette, Theme } from '@mui/material/styles';

export type CountryColors = Partial<Palette['map']['country']>;

export type ThemeMode = 'light' | 'dark';

export interface AppThemeContextProps {
  mode: ThemeMode;
  theme: Theme;
  toggleTheme: () => void;
}
