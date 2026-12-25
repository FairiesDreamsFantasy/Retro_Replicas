export * from '../Dimensions/General';

export interface PoodleDescriptionRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEDESCRIPTION_REGISTRY_INFO: PoodleDescriptionRegistryInfo = {
  id: 'poodledescription',
  name: 'PoodleDescription',
  category: 'Registry',
  subModules: ["Dimensions"]
};
