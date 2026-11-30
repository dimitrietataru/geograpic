import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { City } from '../../types/city';
import cityAdapter from '../adapters/city-adapter';
import { fetchAllCapitals, fetchCities, fetchCountryCities } from '../thunks/city-thunks';

const initialState = cityAdapter.getInitialState({
  loading: false,
  initialLoaded: false,
  allCapitalsLoading: false,
  allCapitalsLoaded: false,
  error: null as string | null,
  count: 0,
});

const citySlice = createSlice({
  name: 'cities',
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
    setCities(state, action: PayloadAction<City[]>) {
      cityAdapter.setAll(state, action.payload);
    },
    addCity(state, action: PayloadAction<City>) {
      cityAdapter.addOne(state, action.payload);
    },
    updateCity(state, action: PayloadAction<City>) {
      cityAdapter.upsertOne(state, action.payload);
    },
    removeCity(state, action: PayloadAction<number>) {
      cityAdapter.removeOne(state, action.payload);
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchCities.pending, state => {
        state.loading = true;
      })
      .addCase(fetchCities.fulfilled, (state, action) => {
        state.loading = false;
        state.initialLoaded = true;
        state.allCapitalsLoaded = false;
        state.count = action.payload.count;
        cityAdapter.setAll(state, action.payload.items);
      })
      .addCase(fetchCities.rejected, (state, action) => {
        if (action.meta.aborted) {
          return;
        }

        state.loading = false;
        state.error = 'Failed to load cities.';
      })
      .addCase(fetchAllCapitals.pending, state => {
        state.loading = true;
        state.allCapitalsLoading = true;
      })
      .addCase(fetchAllCapitals.fulfilled, (state, action) => {
        state.loading = false;
        state.initialLoaded = true;
        state.allCapitalsLoading = false;
        state.allCapitalsLoaded = true;
        cityAdapter.upsertMany(state, action.payload.items);
      })
      .addCase(fetchAllCapitals.rejected, state => {
        state.loading = false;
        state.allCapitalsLoading = false;
        state.error = 'Failed to load capitals.';
      })
      .addCase(fetchCountryCities.pending, state => {
        state.loading = true;
      })
      .addCase(fetchCountryCities.fulfilled, (state, action) => {
        state.loading = false;
        cityAdapter.upsertMany(state, action.payload.items);
      })
      .addCase(fetchCountryCities.rejected, (state, action) => {
        if (action.meta.aborted) {
          return;
        }

        state.loading = false;
        state.error = 'Failed to load cities.';
      });
  },
});

export const { setCities, addCity, updateCity, removeCity } = citySlice.actions;

export default citySlice.reducer;
