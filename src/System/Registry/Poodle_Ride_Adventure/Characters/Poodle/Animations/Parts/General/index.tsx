export * from '../Head/General';
export * from '../Fur/General';
export * from '../Body/General';
export * from '../Tail/General';

export interface PoodlePartsRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEPARTS_REGISTRY_INFO: PoodlePartsRegistryInfo = {
  id: 'poodleparts',
  name: 'PoodleParts',
  category: 'Registry',
  subModules: ["Head","Fur","Body","Tail"]
};
