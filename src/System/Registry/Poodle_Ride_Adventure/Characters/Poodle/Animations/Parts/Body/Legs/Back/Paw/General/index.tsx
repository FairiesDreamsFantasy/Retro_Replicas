export interface PoodleBackPawRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEBACKPAW_REGISTRY_INFO: PoodleBackPawRegistryInfo = {
  id: 'poodlebackpaw',
  name: 'PoodleBackPaw',
  category: 'Registry',
  subModules: []
};
