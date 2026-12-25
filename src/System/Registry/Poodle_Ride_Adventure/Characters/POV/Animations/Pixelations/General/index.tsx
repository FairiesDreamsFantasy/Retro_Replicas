export interface POVPixelationsRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POVPIXELATIONS_REGISTRY_INFO: POVPixelationsRegistryInfo = {
  id: 'povpixelations',
  name: 'POVPixelations',
  category: 'Registry',
  subModules: []
};
