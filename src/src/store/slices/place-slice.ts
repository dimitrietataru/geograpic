import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Place } from '../../types/place';
import placeAdapter from '../adapters/place-adapter';
import { fetchPlaces } from '../thunks/place-thunks';

const initialState = placeAdapter.getInitialState({
  loading: false,
  initialLoaded: false,
  error: null as string | null,
  count: 0,
});

const placeSlice = createSlice({
  name: 'places',
  initialState,
  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setInitialLoading(state, action: PayloadAction<boolean>) {
      state.initialLoaded = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
    setCount(state, action: PayloadAction<number>) {
      state.count = action.payload;
    },
    setPlaces(state, action: PayloadAction<Place[]>) {
      placeAdapter.setAll(state, action.payload);
    },
    addPlace(state, action: PayloadAction<Place>) {
      placeAdapter.addOne(state, action.payload);
    },
    updatePlace(state, action: PayloadAction<Place>) {
      placeAdapter.upsertOne(state, action.payload);
    },
    removePlace(state, action: PayloadAction<number>) {
      placeAdapter.removeOne(state, action.payload);
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchPlaces.pending, state => {
        state.loading = true;
      })
      .addCase(fetchPlaces.fulfilled, (state, action) => {
        state.loading = false;
        state.initialLoaded = true;
        state.count = action.payload.count;
        placeAdapter.setAll(state, action.payload.items);
      })
      .addCase(fetchPlaces.rejected, (state, action) => {
        if (action.meta.aborted) {
          return;
        }

        state.loading = false;
        state.error = 'Failed to load places.';
      });
  },
});

export const { setPlaces, addPlace, updatePlace, removePlace } = placeSlice.actions;

export default placeSlice.reducer;
