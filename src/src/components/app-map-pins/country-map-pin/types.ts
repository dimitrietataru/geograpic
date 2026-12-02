import type { Country } from '../../../types/country';

export interface CountryMapPinProps {
  country: Country;
  priority: number;
  onClick: () => void;

  isInfoOpen: boolean;
  onInfoClose: () => void;
}
