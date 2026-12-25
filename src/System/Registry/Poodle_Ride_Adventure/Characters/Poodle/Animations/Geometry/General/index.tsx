export interface PoodleGeometryRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEGEOMETRY_REGISTRY_INFO: PoodleGeometryRegistryInfo = {
  id: 'poodlegeometry',
  name: 'PoodleGeometry',
  category: 'Registry',
  subModules: []
};
