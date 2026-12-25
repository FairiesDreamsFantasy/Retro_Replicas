export * from '../Paw/General';
export * from '../Front/General';
export * from '../Back/General';

export interface PoodleLegsRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLELEGS_REGISTRY_INFO: PoodleLegsRegistryInfo = {
  id: 'poodlelegs',
  name: 'PoodleLegs',
  category: 'Registry',
  subModules: ["Paw","Front","Back"]
};
