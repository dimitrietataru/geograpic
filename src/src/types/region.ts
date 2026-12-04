import type { ModelBase } from './abstractions/model';
import type { QueryRequest } from './abstractions/query-request';
import type { QueryResponse } from './abstractions/query-response';

export interface Region extends ModelBase {
  countryId: number;
  capitalCityId: number | null;
  code: string;
  codeShort: string;
  name: string;
  nameLocal: string;
  nameLong: string;
  area: number;
  population: number;
  googleId: string;
  pointLat: number;
  pointLng: number;
}

interface RegionQueryFilter {
  code?: string;
  name?: string;
  countryIds?: number[];
}

export type RegionQueryRequest = QueryRequest<RegionQueryFilter>;
export type RegionQueryResponse = QueryResponse<Region>;
