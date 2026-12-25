export interface PoodleNoseRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLENOSE_REGISTRY_INFO: PoodleNoseRegistryInfo = {
  id: 'poodlenose',
  name: 'PoodleNose',
  category: 'Registry',
  subModules: []
};
