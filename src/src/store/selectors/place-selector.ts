import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '..';
import placeAdapter from '../adapters/place-adapter';

const placeState = (state: RootState) => state.places;
const placeSelector = placeAdapter.getSelectors(placeState);

export const getPlacesSelector = (state: RootState) => placeSelector.selectAll(state);
export const getPlaceByIdSelector = (id: number) => (state: RootState) => placeSelector.selectById(state, id);
export const getPlacesTotalSelector = (state: RootState) => placeSelector.selectTotal(state);

export const getPlaceLoadingSelector = (state: RootState) => placeState(state).loading;
export const getPlaceErrorSelector = (state: RootState) => placeState(state).error;
export const getPlaceCountSelector = (state: RootState) => placeState(state).count;

export const getPlacesByCountryIdSelector = createSelector(
  [getPlacesSelector, (_: RootState, countryId: number) => countryId],
  (places, countryId) =>
    places.filter(c => c.countryId === countryId).filter(c => !(c.pointLat === 0 && c.pointLng === 0)),
);
