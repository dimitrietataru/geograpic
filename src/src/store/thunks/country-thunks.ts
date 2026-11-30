import { createAsyncThunk } from '@reduxjs/toolkit';
import { createAppAsyncThunk } from '.';
import { fetchCountriesRequest } from '../../api/requests/country-requests';
import type { CountryQueryRequest, CountryQueryResponse } from '../../types/country';

export const fetchCountries = createAsyncThunk(
  'countries/fetch',
  async (request: CountryQueryRequest, { signal }): Promise<CountryQueryResponse> => {
    return fetchCountriesRequest(request, signal);
  },
);

export const fetchAllCountries = createAppAsyncThunk(
  'countries/fetch-all',
  async (): Promise<CountryQueryResponse> => {
    return fetchCountriesRequest({} as CountryQueryRequest);
  },
  {
    condition: (_, { getState }) => {
      const { allLoading, allLoaded } = getState().countries;

      return !allLoading && !allLoaded;
    },
  },
);
