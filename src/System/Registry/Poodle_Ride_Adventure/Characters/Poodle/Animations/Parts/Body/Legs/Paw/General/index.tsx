export interface PoodlePawRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEPAW_REGISTRY_INFO: PoodlePawRegistryInfo = {
  id: 'poodlepaw',
  name: 'PoodlePaw',
  category: 'Registry',
  subModules: []
};
