export * from '../Neck/General';
export * from '../Legs/General';

export interface PoodleBodyRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEBODY_REGISTRY_INFO: PoodleBodyRegistryInfo = {
  id: 'poodlebody',
  name: 'PoodleBody',
  category: 'Registry',
  subModules: ["Neck","Legs"]
};
