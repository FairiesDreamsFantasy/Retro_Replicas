export * from '../Animations/General';

export interface POVSubsystemRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POVSUBSYSTEM_REGISTRY_INFO: POVSubsystemRegistryInfo = {
  id: 'povsubsystem',
  name: 'POVSubsystem',
  category: 'Registry',
  subModules: ["Animations"]
};
