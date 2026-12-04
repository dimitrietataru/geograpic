import { describe, expect, it } from 'vitest';
import type { Region } from '../types/region';
import { mapPagedRegions, mapRegion, mapRegions } from './region-mapper';

const brasov: Region = {
  id: 1,
  countryId: 1,
  capitalCityId: 2,
  code: 'RO-BV',
  codeShort: 'BV',
  name: 'Brasov',
  nameLocal: 'Brașov',
  nameLong: 'Brasov County',
  area: 5363,
  population: 546615,
  googleId: 'ChI..',
  pointLat: 45.7538,
  pointLng: 25.4359,
};

describe('mapRegion', () => {
  it('maps all region fields', () => {
    expect(mapRegion(brasov)).toEqual(brasov);
  });

  it('maps a null capital city id', () => {
    expect(mapRegion({ ...brasov, capitalCityId: null }).capitalCityId).toBeNull();
  });

  it('maps undefined fields', () => {
    const result = mapRegion({
      id: undefined,
      countryId: undefined,
      capitalCityId: undefined,
      code: undefined,
      codeShort: undefined,
      name: undefined,
      nameLocal: undefined,
      nameLong: undefined,
      area: undefined,
      population: undefined,
      googleId: undefined,
      pointLat: undefined,
      pointLng: undefined,
    });

    expect(result.id).toBeNaN();
    expect(result.countryId).toBeNaN();
    expect(result.capitalCityId).toBeNull();
    expect(result.code).toEqual('');
    expect(result.codeShort).toEqual('');
    expect(result.name).toEqual('');
    expect(result.nameLocal).toEqual('');
    expect(result.nameLong).toEqual('');
    expect(result.area).toEqual(0);
    expect(result.population).toEqual(0);
    expect(result.googleId).toEqual('');
    expect(result.pointLat).toEqual(0);
    expect(result.pointLng).toEqual(0);
  });
});

describe('mapRegions', () => {
  it('maps all regions', () => {
    expect(mapRegions([brasov])).toEqual([brasov]);
  });

  it('handles non-array input', () => {
    expect(mapRegions(undefined)).toEqual([]);
  });
});

describe('mapPagedRegions', () => {
  it('maps the paging fields and the items', () => {
    const result = mapPagedRegions({ page: 1, size: 10, count: 1, items: [brasov] });
    expect(result).toEqual({ page: 1, size: 10, count: 1, items: [brasov] });
  });
});
