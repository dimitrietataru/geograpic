export const PlaceFeature = {
  None: 0,
  Landmark: 1,
  Unesco: 2,
  Peak: 4,
} as const;

export type PlaceFeature = number;
