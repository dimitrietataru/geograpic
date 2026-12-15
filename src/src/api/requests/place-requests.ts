import type { AxiosResponse } from 'axios';
import { getApi } from '..';
import { mapPagedPlaces } from '../../mappers/place-mapper';
import mapQueryParams from '../../mappers/requests/place-params-mapper';
import type { PlaceQueryRequest, PlaceQueryResponse } from '../../types/place';

export const fetchPlacesRequest = async (request: PlaceQueryRequest, signal?: AbortSignal) => {
  const params = mapQueryParams(request);
  const response: AxiosResponse<Partial<PlaceQueryResponse>> = await getApi().get(
    `/api/v1/places?${params.toString()}`,
    { signal },
  );

  return mapPagedPlaces(response?.data);
};
