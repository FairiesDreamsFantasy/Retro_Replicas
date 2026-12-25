export interface PoodlePixelationsRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEPIXELATIONS_REGISTRY_INFO: PoodlePixelationsRegistryInfo = {
  id: 'poodlepixelations',
  name: 'PoodlePixelations',
  category: 'Registry',
  subModules: []
};
