export * from '../Paw/General';

export interface PoodleBackLeftLegRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEBACKLEFTLEG_REGISTRY_INFO: PoodleBackLeftLegRegistryInfo = {
  id: 'poodlebackleftleg',
  name: 'PoodleBackLeftLeg',
  category: 'Registry',
  subModules: ["Paw"]
};
