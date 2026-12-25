export * from '../Stem/General';
export * from '../Ball_Tip/General';

export interface PoodleTailRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLETAIL_REGISTRY_INFO: PoodleTailRegistryInfo = {
  id: 'poodletail',
  name: 'PoodleTail',
  category: 'Registry',
  subModules: ["Stem","Ball_Tip"]
};
