export * from '../Head/General';
export * from '../Fur/General';
export * from '../Body/General';
export * from '../Tail/General';

export interface PoodlePartsCatalog {
  parts: string[];
}

export const POODLE_PARTS_CATALOG: PoodlePartsCatalog = {
  parts: ['Head', 'Fur', 'Body', 'Tail']
};
