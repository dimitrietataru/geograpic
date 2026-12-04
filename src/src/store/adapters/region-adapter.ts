import { createEntityAdapter } from '@reduxjs/toolkit';
import type { Region } from '../../types/region';

const regionAdapter = createEntityAdapter<Region, number>({ selectId: e => e.id });

export default regionAdapter;
