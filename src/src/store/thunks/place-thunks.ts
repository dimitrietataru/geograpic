import { createAppAsyncThunk } from '.';
import { fetchPlacesRequest } from '../../api/requests/place-requests';
import type { PlaceFeature } from '../../types/enums/PlaceFeature';
import { SortDirection } from '../../types/enums/SortDirection';
import type { MapBounds } from '../../types/geo/MapBounds';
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

export const fetchMapPlaces = (size: number, bounds: MapBounds, feature: PlaceFeature) =>
  fetchPlaces({
    page: 1,
    size: size,
    sortBy: 'globalRating',
    sortDirection: SortDirection.Descending,
    filter: { ...bounds, feature },
  });
