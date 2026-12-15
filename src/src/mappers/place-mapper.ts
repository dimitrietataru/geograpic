import isArray from 'lodash/isArray';
import toNumber from 'lodash/toNumber';
import toString from 'lodash/toString';
import type { Place, PlaceQueryResponse } from '../types/place';
import { mapQueryResponse } from './base/query-response-mapper';

export const mapPlace = (place?: Partial<Place>): Place => {
  return {
    id: toNumber(place?.id),
    countryId: toNumber(place?.countryId),
    code: toString(place?.code),
    name: toString(place?.name),
    nameDisplay: toString(place?.nameDisplay),
    address: toString(place?.address),
    googleId: toString(place?.googleId),
    pointLat: toNumber(place?.pointLat ?? 0),
    pointLng: toNumber(place?.pointLng ?? 0),
    altitude: toNumber(place?.altitude ?? 0),
    globalRating: toNumber(place?.globalRating ?? 0),
    localRating: toNumber(place?.localRating ?? 0),
    type: toNumber(place?.type ?? 0),
    category: toNumber(place?.category ?? 0),
    feature: toNumber(place?.feature ?? 0),
  };
};

export const mapPlaces = (places?: Partial<Place[]>): Place[] => {
  if (!isArray(places)) {
    return [];
  }

  return places?.map(mapPlace);
};

export const mapPagedPlaces = (response?: Partial<PlaceQueryResponse>): PlaceQueryResponse => {
  return mapQueryResponse(response, mapPlaces);
};
