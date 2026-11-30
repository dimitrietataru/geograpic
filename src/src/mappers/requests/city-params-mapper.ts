import toString from 'lodash/toString';
import type { CityQueryRequest } from '../../types/city';

const mapQueryParams = (request: CityQueryRequest): URLSearchParams => {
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

  if (request.filter?.name) {
    params.set('name', toString(request.filter?.name));
  }

  if (request.filter?.type) {
    params.set('type', toString(request.filter?.type));
  }

  if (request.filter?.countryIds?.length) {
    request.filter.countryIds.forEach(id => {
      params.append('countryIds', toString(id));
    });
  }

  return params;
};

export default mapQueryParams;
