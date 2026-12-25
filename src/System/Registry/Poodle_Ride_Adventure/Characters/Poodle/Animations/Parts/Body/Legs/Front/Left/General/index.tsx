export * from '../Paw/General';

export interface PoodleFrontLeftLegRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEFRONTLEFTLEG_REGISTRY_INFO: PoodleFrontLeftLegRegistryInfo = {
  id: 'poodlefrontleftleg',
  name: 'PoodleFrontLeftLeg',
  category: 'Registry',
  subModules: ["Paw"]
};
