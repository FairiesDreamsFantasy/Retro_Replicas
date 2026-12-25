export * from '../2-D/General';
export * from '../3-D/General';
export * from '../Polygons/General';
export * from '../Pixelations/General';
export * from '../Geometry/General';
export * from '../Color_Palette/General';
export * from '../Parts/General';

export interface PoodleAnimationsRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLEANIMATIONS_REGISTRY_INFO: PoodleAnimationsRegistryInfo = {
  id: 'poodleanimations',
  name: 'PoodleAnimations',
  category: 'Registry',
  subModules: ["2-D","3-D","Polygons","Pixelations","Geometry","Color_Palette","Parts"]
};
