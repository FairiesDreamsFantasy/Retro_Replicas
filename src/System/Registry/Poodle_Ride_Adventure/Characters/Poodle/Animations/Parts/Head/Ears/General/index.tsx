export * from '../Left/General';
export * from '../Right/General';

export interface PoodleEarsRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEEARS_REGISTRY_INFO: PoodleEarsRegistryInfo = {
  id: 'poodleears',
  name: 'PoodleEars',
  category: 'Registry',
  subModules: ["Left","Right"]
};
