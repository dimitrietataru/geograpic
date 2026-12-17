import { createAppAsyncThunk } from '.';
import { fetchPlacesRequest } from '../../api/requests/place-requests';
import type { PlaceQueryRequest, PlaceQueryResponse } from '../../types/place';

export const fetchPlaces = createAppAsyncThunk(
  'places/fetch',
  async (request: PlaceQueryRequest, { signal }): Promise<PlaceQueryResponse> => {
    return fetchPlacesRequest(request, signal);
  },
  {
    condition: (_, { getState }) => {
      const { loading } = getState().places;

      return !loading;
    },
  },
);
