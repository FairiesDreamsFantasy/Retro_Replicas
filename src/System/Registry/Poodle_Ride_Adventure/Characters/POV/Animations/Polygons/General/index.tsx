export interface POVPolygonsRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POVPOLYGONS_REGISTRY_INFO: POVPolygonsRegistryInfo = {
  id: 'povpolygons',
  name: 'POVPolygons',
  category: 'Registry',
  subModules: []
};
