export * from '../Tiara/General';
export * from '../Collar/General';

export interface PoodleAccessoriesRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEACCESSORIES_REGISTRY_INFO: PoodleAccessoriesRegistryInfo = {
  id: 'poodleaccessories',
  name: 'PoodleAccessories',
  category: 'Registry',
  subModules: ["Tiara","Collar"]
};
