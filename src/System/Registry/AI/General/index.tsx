export * from '../External/General';

export interface AIRegistryCatalog {
  totalModules: number;
  subcategories: string[];
}

export const AI_REGISTRY_CATALOG: AIRegistryCatalog = {
  totalModules: 1,
  subcategories: ['External', 'External/Gemini']
};
