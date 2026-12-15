import { createEntityAdapter } from '@reduxjs/toolkit';
import type { Place } from '../../types/place';

const placeAdapter = createEntityAdapter<Place, number>({ selectId: e => e.id });

export default placeAdapter;
