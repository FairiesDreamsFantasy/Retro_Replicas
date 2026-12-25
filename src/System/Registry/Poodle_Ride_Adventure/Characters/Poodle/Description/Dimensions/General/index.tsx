export interface PoodleDimensionsRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEDIMENSIONS_REGISTRY_INFO: PoodleDimensionsRegistryInfo = {
  id: 'poodledimensions',
  name: 'PoodleDimensions',
  category: 'Registry',
  subModules: []
};
