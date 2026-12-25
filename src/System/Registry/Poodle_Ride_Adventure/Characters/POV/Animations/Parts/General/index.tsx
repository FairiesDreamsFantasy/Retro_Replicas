export interface POVPartsRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POVPARTS_REGISTRY_INFO: POVPartsRegistryInfo = {
  id: 'povparts',
  name: 'POVParts',
  category: 'Registry',
  subModules: []
};
