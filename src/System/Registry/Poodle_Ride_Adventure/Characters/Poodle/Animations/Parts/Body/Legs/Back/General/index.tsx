export * from '../Paw/General';
export * from '../Left/General';
export * from '../Right/General';

export interface PoodleBackLegsRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEBACKLEGS_REGISTRY_INFO: PoodleBackLegsRegistryInfo = {
  id: 'poodlebacklegs',
  name: 'PoodleBackLegs',
  category: 'Registry',
  subModules: ["Paw","Left","Right"]
};
