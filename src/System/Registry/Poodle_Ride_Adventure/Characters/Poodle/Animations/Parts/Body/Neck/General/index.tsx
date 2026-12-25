export interface PoodleNeckRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLENECK_REGISTRY_INFO: PoodleNeckRegistryInfo = {
  id: 'poodleneck',
  name: 'PoodleNeck',
  category: 'Registry',
  subModules: []
};
