export * from '../Ears/General';
export * from '../Eyes/General';
export * from '../Nose/General';

export interface PoodleHeadRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEHEAD_REGISTRY_INFO: PoodleHeadRegistryInfo = {
  id: 'poodlehead',
  name: 'PoodleHead',
  category: 'Registry',
  subModules: ["Ears","Eyes","Nose"]
};
