import isNil from 'lodash/isNil';
import toString from 'lodash/toString';
import type { PlaceQueryRequest } from '../../types/place';

const mapQueryParams = (request: PlaceQueryRequest): URLSearchParams => {
  const params = new URLSearchParams();

  if (request.page) {
    params.set('page', toString(request.page));
  }

  if (request.size) {
    params.set('size', toString(request.size));
  }

  if (request.sortBy) {
    params.set('sortBy', toString(request.sortBy));
  }

  if (request.sortDirection) {
    params.set('sortDirection', toString(request.sortDirection));
  }

  if (request.filter?.code) {
    params.set('code', toString(request.filter?.code));
  }

  if (request.filter?.type) {
    params.set('type', toString(request.filter?.type));
  }

  if (request.filter?.category) {
    params.set('category', toString(request.filter?.category));
  }

  if (request.filter?.feature) {
    params.set('feature', toString(request.filter?.feature));
  }

  if (request.filter?.countryIds?.length) {
    request.filter.countryIds.forEach(id => {
      params.append('countryIds', toString(id));
    });
  }

  if (!isNil(request.filter?.north)) {
    params.set('north', toString(request.filter?.north));
  }

  if (!isNil(request.filter?.south)) {
    params.set('south', toString(request.filter?.south));
  }

  if (!isNil(request.filter?.east)) {
    params.set('east', toString(request.filter?.east));
  }

  if (!isNil(request.filter?.west)) {
    params.set('west', toString(request.filter?.west));
  }

  return params;
};

export default mapQueryParams;
