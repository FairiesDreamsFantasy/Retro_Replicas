export interface POV2DRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POV2D_REGISTRY_INFO: POV2DRegistryInfo = {
  id: 'pov2d',
  name: 'POV2D',
  category: 'Registry',
  subModules: []
};
