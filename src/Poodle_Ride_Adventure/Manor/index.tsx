export * from './General';
export * from './1st_Floor';
export * from './Garden';
import { PlaceDefinition } from './General';
import { foyerPlaceDefinition } from './1st_Floor/Foyer';
import { gardenPlaceDefinition } from './Garden';
import { westPlaygroundPlaceDefinition } from './1st_Floor/West_Blue_Carpeted_Playground';
import { eastPlaygroundPlaceDefinition } from './1st_Floor/East_White_Carpeted_Playground';

export const MANOR_PLACES_REGISTRY: Record<string, PlaceDefinition> = {
  Foyer: foyerPlaceDefinition,
  Garden: gardenPlaceDefinition,
  West_Blue_Carpeted_Playground: westPlaygroundPlaceDefinition,
  East_White_Carpeted_Playground: eastPlaygroundPlaceDefinition
};

export function getManorPlace(area: string): PlaceDefinition {
  return MANOR_PLACES_REGISTRY[area] || foyerPlaceDefinition;
}
