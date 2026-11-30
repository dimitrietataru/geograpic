import { createAsyncThunk } from '@reduxjs/toolkit';
import { createAppAsyncThunk } from '.';
import { fetchCitiesRequest } from '../../api/requests/city-requests';
import type { CityQueryRequest, CityQueryResponse } from '../../types/city';
import { CityTypes } from '../../types/enums/CityTypes';

export const fetchCities = createAsyncThunk(
  'cities/fetch',
  async (request: CityQueryRequest, { signal }): Promise<CityQueryResponse> => {
    return fetchCitiesRequest(request, signal);
  },
);

export const fetchAllCapitals = createAppAsyncThunk(
  'cities/fetch-all-capitals',
  async (): Promise<CityQueryResponse> => {
    return fetchCitiesRequest({ filter: { type: CityTypes.Capital } });
  },
  {
    condition: (_, { getState }) => {
      const { allCapitalsLoading, allCapitalsLoaded } = getState().cities;

      return !allCapitalsLoading && !allCapitalsLoaded;
    },
  },
);

export const fetchCountryCities = createAsyncThunk(
  'cities/fetch-country-cities',
  async (countryId: number, { signal }): Promise<CityQueryResponse> => {
    return fetchCitiesRequest({ filter: { countryIds: [countryId] } }, signal);
  },
);
