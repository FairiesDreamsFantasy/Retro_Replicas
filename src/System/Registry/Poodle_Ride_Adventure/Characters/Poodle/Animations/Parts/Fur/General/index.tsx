export * from '../Skin/General';

export interface PoodleFurRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEFUR_REGISTRY_INFO: PoodleFurRegistryInfo = {
  id: 'poodlefur',
  name: 'PoodleFur',
  category: 'Registry',
  subModules: ["Skin"]
};
