import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '..';
import regionAdapter from '../adapters/region-adapter';

const regionState = (state: RootState) => state.regions;
const regionSelector = regionAdapter.getSelectors(regionState);

export const getRegionsSelector = (state: RootState) => regionSelector.selectAll(state);
export const getRegionByIdSelector = (id: number) => (state: RootState) => regionSelector.selectById(state, id);
export const getRegionsTotalSelector = (state: RootState) => regionSelector.selectTotal(state);

export const getRegionLoadingSelector = (state: RootState) => regionState(state).loading;
export const getRegionErrorSelector = (state: RootState) => regionState(state).error;
export const getRegionCountSelector = (state: RootState) => regionState(state).count;

export const getRegionsByCountryIdSelector = createSelector(
  [getRegionsSelector, (_: RootState, countryId: number) => countryId],
  (regions, countryId) => regions.filter(r => r.countryId === countryId),
);
