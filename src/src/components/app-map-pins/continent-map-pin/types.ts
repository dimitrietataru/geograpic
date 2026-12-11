import type { Continent } from '../../../types/continent';

export interface ContinentMapPinProps {
  continent: Continent;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}
