export interface POV3DRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POV3D_REGISTRY_INFO: POV3DRegistryInfo = {
  id: 'pov3d',
  name: 'POV3D',
  category: 'Registry',
  subModules: []
};
