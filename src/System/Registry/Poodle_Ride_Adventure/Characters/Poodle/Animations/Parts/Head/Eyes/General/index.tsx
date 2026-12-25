export * from '../Left/General';
export * from '../Right/General';

export interface PoodleEyesRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEEYES_REGISTRY_INFO: PoodleEyesRegistryInfo = {
  id: 'poodleeyes',
  name: 'PoodleEyes',
  category: 'Registry',
  subModules: ["Left","Right"]
};
