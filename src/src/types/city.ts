import type { ModelBase } from './abstractions/model';
import type { QueryRequest } from './abstractions/query-request';
import type { QueryResponse } from './abstractions/query-response';
import type { CityTypes } from './enums/CityTypes';

export interface City extends ModelBase {
  countryId: number;
  code: string;
  name: string;
  nameLocal: string;
  population: number;
  googleId: string;
  pointLat: number;
  pointLng: number;
  type: CityTypes;
}

interface CityQueryFilter {
  code?: string;
  name?: string;
  type?: CityTypes;
  countryIds?: number[];
}

export type CityQueryRequest = QueryRequest<CityQueryFilter>;
export type CityQueryResponse = QueryResponse<City>;
