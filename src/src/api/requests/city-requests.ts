import type { AxiosResponse } from 'axios';
import { getApi } from '..';
import { mapPagedCities } from '../../mappers/city-mapper';
import mapQueryParams from '../../mappers/requests/city-params-mapper';
import type { CityQueryRequest, CityQueryResponse } from '../../types/city';

export const fetchCitiesRequest = async (request: CityQueryRequest, signal?: AbortSignal) => {
  const params = mapQueryParams(request);
  const response: AxiosResponse<Partial<CityQueryResponse>> = await getApi().get(
    `/api/v1/cities?${params.toString()}`,
    { signal },
  );

  return mapPagedCities(response?.data);
};
