import isArray from 'lodash/isArray';
import isNil from 'lodash/isNil';
import toNumber from 'lodash/toNumber';
import toString from 'lodash/toString';
import type { Region, RegionQueryResponse } from '../types/region';
import { mapQueryResponse } from './base/query-response-mapper';

export const mapRegion = (region?: Partial<Region>): Region => {
  return {
    id: toNumber(region?.id),
    countryId: toNumber(region?.countryId),
    capitalCityId: isNil(region?.capitalCityId) ? null : toNumber(region?.capitalCityId),
    code: toString(region?.code),
    codeShort: toString(region?.codeShort),
    name: toString(region?.name),
    nameLocal: toString(region?.nameLocal),
    nameLong: toString(region?.nameLong),
    area: toNumber(region?.area ?? 0),
    population: toNumber(region?.population ?? 0),
    googleId: toString(region?.googleId),
    pointLat: toNumber(region?.pointLat ?? 0),
    pointLng: toNumber(region?.pointLng ?? 0),
  };
};

export const mapRegions = (regions?: Partial<Region[]>): Region[] => {
  if (!isArray(regions)) {
    return [];
  }

  return regions?.map(mapRegion);
};

export const mapPagedRegions = (response?: Partial<RegionQueryResponse>): RegionQueryResponse => {
  return mapQueryResponse(response, mapRegions);
};
