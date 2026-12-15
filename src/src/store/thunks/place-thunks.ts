import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchPlacesRequest } from '../../api/requests/place-requests';
import type { PlaceQueryRequest, PlaceQueryResponse } from '../../types/place';

export const fetchPlaces = createAsyncThunk(
  'places/fetch',
  async (request: PlaceQueryRequest, { signal }): Promise<PlaceQueryResponse> => {
    return fetchPlacesRequest(request, signal);
  },
);
