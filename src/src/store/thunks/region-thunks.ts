import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchRegionsRequest } from '../../api/requests/region-requests';
import type { RegionQueryRequest, RegionQueryResponse } from '../../types/region';

export const fetchRegions = createAsyncThunk(
  'regions/fetch',
  async (request: RegionQueryRequest, { signal }): Promise<RegionQueryResponse> => {
    return fetchRegionsRequest(request, signal);
  },
);

export const fetchCountryRegions = createAsyncThunk(
  'regions/fetch-country-regions',
  async (countryId: number, { signal }): Promise<RegionQueryResponse> => {
    return fetchRegionsRequest({ filter: { countryIds: [countryId] } }, signal);
  },
);
