export interface Poodle2DRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLE2D_REGISTRY_INFO: Poodle2DRegistryInfo = {
  id: 'poodle2d',
  name: 'Poodle2D',
  category: 'Registry',
  subModules: []
};
