import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Region } from '../../types/region';
import regionAdapter from '../adapters/region-adapter';
import { fetchCountryRegions, fetchRegions } from '../thunks/region-thunks';

const initialState = regionAdapter.getInitialState({
  loading: false,
  initialLoaded: false,
  error: null as string | null,
  count: 0,
});

const regionSlice = createSlice({
  name: 'regions',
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
    setRegions(state, action: PayloadAction<Region[]>) {
      regionAdapter.setAll(state, action.payload);
    },
    addRegion(state, action: PayloadAction<Region>) {
      regionAdapter.addOne(state, action.payload);
    },
    updateRegion(state, action: PayloadAction<Region>) {
      regionAdapter.upsertOne(state, action.payload);
    },
    removeRegion(state, action: PayloadAction<number>) {
      regionAdapter.removeOne(state, action.payload);
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchRegions.pending, state => {
        state.loading = true;
      })
      .addCase(fetchRegions.fulfilled, (state, action) => {
        state.loading = false;
        state.initialLoaded = true;
        state.count = action.payload.count;
        regionAdapter.setAll(state, action.payload.items);
      })
      .addCase(fetchRegions.rejected, (state, action) => {
        if (action.meta.aborted) {
          return;
        }

        state.loading = false;
        state.error = 'Failed to load regions.';
      })
      .addCase(fetchCountryRegions.pending, state => {
        state.loading = true;
      })
      .addCase(fetchCountryRegions.fulfilled, (state, action) => {
        state.loading = false;
        regionAdapter.upsertMany(state, action.payload.items);
      })
      .addCase(fetchCountryRegions.rejected, (state, action) => {
        if (action.meta.aborted) {
          return;
        }

        state.loading = false;
        state.error = 'Failed to load regions.';
      });
  },
});

export const { setRegions, addRegion, updateRegion, removeRegion } = regionSlice.actions;

export default regionSlice.reducer;
