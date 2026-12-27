export const PlaceFeature = {
  None: 0,
  Landmark: 1,
  Unesco: 2,
  Peak: 4,
  NationalPark: 8,
} as const;

export type PlaceFeature = number;
