export interface Poodle3DRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLE3D_REGISTRY_INFO: Poodle3DRegistryInfo = {
  id: 'poodle3d',
  name: 'Poodle3D',
  category: 'Registry',
  subModules: []
};
