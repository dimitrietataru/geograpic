import type { Theme } from '@mui/material/styles';

export const getContinentFillColor = (theme: Theme, continentCode: string): string => {
  switch (continentCode) {
    case 'AF':
      return theme.palette.map.continent.af.fillColor;
    case 'AS':
      return theme.palette.map.continent.as.fillColor;
    case 'EU':
      return theme.palette.map.continent.eu.fillColor;
    case 'OC':
      return theme.palette.map.continent.oc.fillColor;
    case 'NA':
      return theme.palette.map.continent.na.fillColor;
    case 'SA':
      return theme.palette.map.continent.sa.fillColor;
    default:
      return '';
  }
};

export const getContinentStrokeColor = (theme: Theme, continentCode: string): string => {
  switch (continentCode) {
    case 'AF':
      return theme.palette.map.continent.af.strokeColor;
    case 'AS':
      return theme.palette.map.continent.as.strokeColor;
    case 'EU':
      return theme.palette.map.continent.eu.strokeColor;
    case 'OC':
      return theme.palette.map.continent.oc.strokeColor;
    case 'NA':
      return theme.palette.map.continent.na.strokeColor;
    case 'SA':
      return theme.palette.map.continent.sa.strokeColor;
    default:
      return '';
  }
};

export const getContinentFillOpacity = (zoom: number): number => {
  if (zoom >= 2) {
    return 1;
  }

  return Math.max(0.8, 1 - 0.1 * Math.max(0, Math.ceil(zoom) - 2));
};

export const getContinentStrokeWeight = (zoom: number): number => {
  return Math.max(0.4, 1 - 0.2 * Math.max(0, Math.ceil(zoom) - 3));
};

export const getCountryFillColor = (theme: Theme, countryCode: string): string => {
  const countryColors = theme.palette.map.country;
  const key = countryCode.toLowerCase() as keyof typeof countryColors;

  return key in countryColors ? countryColors[key].fillColor : '';
};

export const getCountryStrokeWeight = (zoom: number): number => {
  return Math.max(0.6, 1 - 0.1 * Math.max(0, Math.ceil(zoom) - 5));
};
