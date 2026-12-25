export interface POVGeometryRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POVGEOMETRY_REGISTRY_INFO: POVGeometryRegistryInfo = {
  id: 'povgeometry',
  name: 'POVGeometry',
  category: 'Registry',
  subModules: []
};
