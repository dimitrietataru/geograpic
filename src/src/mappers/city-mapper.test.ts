import { describe, expect, it } from 'vitest';
import type { City } from '../types/city';
import { CityTypes } from '../types/enums/CityTypes';
import { mapCities, mapCity, mapPagedCities } from './city-mapper';

const bucharest: City = {
  id: 1,
  countryId: 1,
  code: 'ROBUH',
  name: 'Bucharest',
  nameLocal: 'Bucuresti',
  population: 1716000,
  googleId: 'ChI..',
  pointLat: 44.4268,
  pointLng: 26.1025,
  type: CityTypes.Capital | CityTypes.RegionCapital,
};

describe('mapCity', () => {
  it('maps all city fields', () => {
    expect(mapCity(bucharest)).toEqual(bucharest);
  });

  it('maps undefined fields', () => {
    const result = mapCity({
      id: undefined,
      countryId: undefined,
      code: undefined,
      name: undefined,
      nameLocal: undefined,
      population: undefined,
      googleId: undefined,
      pointLat: undefined,
      pointLng: undefined,
      type: undefined,
    });

    expect(result.id).toBeNaN();
    expect(result.countryId).toBeNaN();
    expect(result.code).toEqual('');
    expect(result.name).toEqual('');
    expect(result.nameLocal).toEqual('');
    expect(result.population).toEqual(0);
    expect(result.googleId).toEqual('');
    expect(result.pointLat).toEqual(0);
    expect(result.pointLng).toEqual(0);
    expect(result.type).toEqual(CityTypes.None);
  });
});

describe('mapCities', () => {
  it('maps all cities', () => {
    expect(mapCities([bucharest])).toEqual([bucharest]);
  });

  it('handles non-array input', () => {
    expect(mapCities(undefined)).toEqual([]);
  });
});

describe('mapPagedCities', () => {
  it('maps the paging fields and the items', () => {
    const result = mapPagedCities({ page: 1, size: 10, count: 1, items: [bucharest] });
    expect(result).toEqual({ page: 1, size: 10, count: 1, items: [bucharest] });
  });
});
