import type { AxiosResponse } from 'axios';
import { getApi } from '..';
import { mapPagedRegions } from '../../mappers/region-mapper';
import mapQueryParams from '../../mappers/requests/region-params-mapper';
import type { RegionQueryRequest, RegionQueryResponse } from '../../types/region';

export const fetchRegionsRequest = async (request: RegionQueryRequest, signal?: AbortSignal) => {
  const params = mapQueryParams(request);
  const response: AxiosResponse<Partial<RegionQueryResponse>> = await getApi().get(
    `/api/v1/regions?${params.toString()}`,
    { signal },
  );

  return mapPagedRegions(response?.data);
};
