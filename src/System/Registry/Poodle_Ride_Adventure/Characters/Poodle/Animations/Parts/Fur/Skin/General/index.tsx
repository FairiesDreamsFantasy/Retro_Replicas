export interface PoodleSkinRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLESKIN_REGISTRY_INFO: PoodleSkinRegistryInfo = {
  id: 'poodleskin',
  name: 'PoodleSkin',
  category: 'Registry',
  subModules: []
};
