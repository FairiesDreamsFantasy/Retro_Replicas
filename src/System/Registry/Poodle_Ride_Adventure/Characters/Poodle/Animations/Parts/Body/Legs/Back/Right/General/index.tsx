export * from '../Paw/General';

export interface PoodleBackRightLegRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEBACKRIGHTLEG_REGISTRY_INFO: PoodleBackRightLegRegistryInfo = {
  id: 'poodlebackrightleg',
  name: 'PoodleBackRightLeg',
  category: 'Registry',
  subModules: ["Paw"]
};
