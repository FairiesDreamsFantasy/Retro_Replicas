export * from '../2-D/General';
export * from '../3-D/General';
export * from '../Polygons/General';
export * from '../Pixelations/General';
export * from '../Geometry/General';
export * from '../Color_Palette/General';
export * from '../Parts/General';

export interface POVAnimationsRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POVANIMATIONS_REGISTRY_INFO: POVAnimationsRegistryInfo = {
  id: 'povanimations',
  name: 'POVAnimations',
  category: 'Registry',
  subModules: ["2-D","3-D","Polygons","Pixelations","Geometry","Color_Palette","Parts"]
};
