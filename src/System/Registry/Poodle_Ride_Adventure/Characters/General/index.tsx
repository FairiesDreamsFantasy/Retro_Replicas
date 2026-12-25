export * from '../Poodle/General';
export * from '../POV/General';

export interface PoodleCharactersRegistryRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLECHARACTERSREGISTRY_REGISTRY_INFO: PoodleCharactersRegistryRegistryInfo = {
  id: 'poodlecharactersregistry',
  name: 'PoodleCharactersRegistry',
  category: 'Registry',
  subModules: ["Poodle","POV"]
};
