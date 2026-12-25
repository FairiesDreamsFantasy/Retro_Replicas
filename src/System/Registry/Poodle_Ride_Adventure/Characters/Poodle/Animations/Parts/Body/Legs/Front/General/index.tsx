export * from '../Paw/General';
export * from '../Left/General';
export * from '../Right/General';

export interface PoodleFrontLegsRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEFRONTLEGS_REGISTRY_INFO: PoodleFrontLegsRegistryInfo = {
  id: 'poodlefrontlegs',
  name: 'PoodleFrontLegs',
  category: 'Registry',
  subModules: ["Paw","Left","Right"]
};
