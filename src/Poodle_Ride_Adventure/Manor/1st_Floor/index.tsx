export * from './General';
export * from './Foyer';
export * from './West_Blue_Carpeted_Playground';
export * from './East_White_Carpeted_Playground';
import { foyerPlaceDefinition } from './Foyer';
import { westPlaygroundPlaceDefinition } from './West_Blue_Carpeted_Playground';
import { eastPlaygroundPlaceDefinition } from './East_White_Carpeted_Playground';
import { PlaceDefinition } from '../General';

export const FIRST_FLOOR_PLACES: Record<string, PlaceDefinition> = {
  Foyer: foyerPlaceDefinition,
  West_Blue_Carpeted_Playground: westPlaygroundPlaceDefinition,
  East_White_Carpeted_Playground: eastPlaygroundPlaceDefinition,
};
