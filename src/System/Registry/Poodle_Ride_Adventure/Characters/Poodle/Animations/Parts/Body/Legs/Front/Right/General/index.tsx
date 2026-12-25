export * from '../Paw/General';

export interface PoodleFrontRightLegRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEFRONTRIGHTLEG_REGISTRY_INFO: PoodleFrontRightLegRegistryInfo = {
  id: 'poodlefrontrightleg',
  name: 'PoodleFrontRightLeg',
  category: 'Registry',
  subModules: ["Paw"]
};
