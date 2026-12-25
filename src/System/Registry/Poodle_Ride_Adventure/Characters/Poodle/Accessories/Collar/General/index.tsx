export interface PoodleCollarRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLECOLLAR_REGISTRY_INFO: PoodleCollarRegistryInfo = {
  id: 'poodlecollar',
  name: 'PoodleCollar',
  category: 'Registry',
  subModules: []
};
