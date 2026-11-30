import isArray from 'lodash/isArray';
import toNumber from 'lodash/toNumber';
import toString from 'lodash/toString';
import type { City, CityQueryResponse } from '../types/city';
import { mapQueryResponse } from './base/query-response-mapper';

export const mapCity = (city?: Partial<City>): City => {
  return {
    id: toNumber(city?.id),
    countryId: toNumber(city?.countryId),
    code: toString(city?.code),
    name: toString(city?.name),
    nameLocal: toString(city?.nameLocal),
    population: toNumber(city?.population ?? 0),
    googleId: toString(city?.googleId),
    pointLat: toNumber(city?.pointLat ?? 0),
    pointLng: toNumber(city?.pointLng ?? 0),
    type: toNumber(city?.type ?? 0),
  };
};

export const mapCities = (cities?: Partial<City[]>): City[] => {
  if (!isArray(cities)) {
    return [];
  }

  return cities?.map(mapCity);
};

export const mapPagedCities = (response?: Partial<CityQueryResponse>): CityQueryResponse => {
  return mapQueryResponse(response, mapCities);
};
