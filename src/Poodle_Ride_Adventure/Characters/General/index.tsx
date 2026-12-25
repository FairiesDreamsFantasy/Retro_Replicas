export * from '../Poodle/General';
export * from '../POV/General';

export interface PoodleCharactersCatalog {
  modules: string[];
}

export const POODLE_CHARACTERS_CATALOG: PoodleCharactersCatalog = {
  modules: ['Poodle', 'POV']
};
