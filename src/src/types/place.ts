import type { ModelBase } from './abstractions/model';
import type { QueryRequest } from './abstractions/query-request';
import type { QueryResponse } from './abstractions/query-response';
import type { PlaceCategories } from './enums/PlaceCategories';
import type { PlaceFeature } from './enums/PlaceFeature';
import type { PlaceTypes } from './enums/PlaceTypes';

export interface Place extends ModelBase {
  countryId: number;
  code: string;
  name: string;
  nameDisplay: string;
  address: string;
  googleId: string;
  pointLat: number;
  pointLng: number;
  altitude: number;
  globalRating: number;
  localRating: number;
  type: PlaceTypes;
  category: PlaceCategories;
  feature: PlaceFeature;
}

interface PlaceQueryFilter {
  code?: string;
  type?: PlaceTypes;
  category?: PlaceCategories;
  feature?: PlaceFeature;
  countryIds?: number[];
  north?: number;
  south?: number;
  east?: number;
  west?: number;
}

export type PlaceQueryRequest = QueryRequest<PlaceQueryFilter>;
export type PlaceQueryResponse = QueryResponse<Place>;
