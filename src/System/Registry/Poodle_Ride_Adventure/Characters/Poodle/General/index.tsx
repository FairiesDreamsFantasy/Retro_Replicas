export * from '../Description/General';
export * from '../Accessories/General';
export * from '../Animations/General';

export interface PoodleSubsystemRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLESUBSYSTEM_REGISTRY_INFO: PoodleSubsystemRegistryInfo = {
  id: 'poodlesubsystem',
  name: 'PoodleSubsystem',
  category: 'Registry',
  subModules: ["Description","Accessories","Animations"]
};
