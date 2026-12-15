import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '..';
import { CityTypes } from '../../types/enums/CityTypes';
import cityAdapter from '../adapters/city-adapter';
import { getCountriesByContinentIdSelector } from './country-selector';

const cityState = (state: RootState) => state.cities;
const citySelector = cityAdapter.getSelectors(cityState);

export const getCitiesSelector = (state: RootState) => citySelector.selectAll(state);
export const getCityByIdSelector = (id: number) => (state: RootState) => citySelector.selectById(state, id);
export const getCitiesTotalSelector = (state: RootState) => citySelector.selectTotal(state);

export const getCityLoadingSelector = (state: RootState) => cityState(state).loading;
export const getCityErrorSelector = (state: RootState) => cityState(state).error;
export const getCityCountSelector = (state: RootState) => cityState(state).count;

export const getCapitalsByContinentIdSelector = createSelector(
  [getCitiesSelector, getCountriesByContinentIdSelector],
  (cities, countries) => {
    const countryIds = new Set(countries.map(c => c.id));
    return cities
      .filter(c => (c.type & CityTypes.Capital) !== 0)
      .filter(c => countryIds.has(c.countryId))
      .filter(c => !(c.pointLat === 0 && c.pointLng === 0));
  },
);

export const getCapitalsByCountryIdSelector = createSelector(
  [getCitiesSelector, (_: RootState, countryId: number) => countryId],
  (cities, countryId) =>
    cities
      .filter(c => (c.type & (CityTypes.Capital | CityTypes.RegionCapital)) !== 0)
      .filter(c => c.countryId === countryId)
      .filter(c => !(c.pointLat === 0 && c.pointLng === 0)),
);

export const getCitiesByCountryIdSelector = createSelector(
  [getCitiesSelector, (_: RootState, countryId: number) => countryId],
  (cities, countryId) =>
    cities.filter(c => c.countryId === countryId).filter(c => !(c.pointLat === 0 && c.pointLng === 0)),
);
