import { describe, expect, it } from 'vitest';
import { PlaceCategories } from '../types/enums/PlaceCategories';
import { PlaceFeature } from '../types/enums/PlaceFeature';
import { PlaceTypes } from '../types/enums/PlaceTypes';
import type { Place } from '../types/place';
import { mapPagedPlaces, mapPlace, mapPlaces } from './place-mapper';

const pelesCastle: Place = {
  id: 1,
  countryId: 1,
  code: '8GQ79G5V+X3',
  name: 'Peles Casle',
  nameDisplay: 'Peles Castle',
  address: 'Aleea Peleșului 2, 106100 Sinaia, Romania',
  googleId: 'ChI..',
  pointLat: 45.3599,
  pointLng: 25.5426,
  altitude: 0,
  globalRating: 71.666,
  localRating: 93.729,
  type: PlaceTypes.Culture | PlaceTypes.Leisure,
  category: PlaceCategories.Castle,
  feature: PlaceFeature.Landmark,
};

describe('mapPlace', () => {
  it('maps all place fields', () => {
    expect(mapPlace(pelesCastle)).toEqual(pelesCastle);
  });

  it('maps undefined fields', () => {
    const result = mapPlace({
      id: undefined,
      countryId: undefined,
      code: undefined,
      name: undefined,
      nameDisplay: undefined,
      address: undefined,
      googleId: undefined,
      pointLat: undefined,
      pointLng: undefined,
      altitude: undefined,
      globalRating: undefined,
      localRating: undefined,
      type: undefined,
      category: undefined,
      feature: undefined,
    });

    expect(result.id).toBeNaN();
    expect(result.countryId).toBeNaN();
    expect(result.code).toEqual('');
    expect(result.name).toEqual('');
    expect(result.nameDisplay).toEqual('');
    expect(result.address).toEqual('');
    expect(result.googleId).toEqual('');
    expect(result.pointLat).toEqual(0);
    expect(result.pointLng).toEqual(0);
    expect(result.altitude).toEqual(0);
    expect(result.globalRating).toEqual(0);
    expect(result.localRating).toEqual(0);
    expect(result.type).toEqual(PlaceTypes.None);
    expect(result.category).toEqual(PlaceCategories.None);
    expect(result.feature).toEqual(PlaceFeature.None);
  });
});

describe('mapPlaces', () => {
  it('maps all places', () => {
    expect(mapPlaces([pelesCastle])).toEqual([pelesCastle]);
  });

  it('handles non-array input', () => {
    expect(mapPlaces(undefined)).toEqual([]);
  });
});

describe('mapPagedPlaces', () => {
  it('maps the paging fields and the items', () => {
    const result = mapPagedPlaces({ page: 1, size: 10, count: 1, items: [pelesCastle] });
    expect(result).toEqual({ page: 1, size: 10, count: 1, items: [pelesCastle] });
  });
});
