export * from '../Texture_Palette/General';
export * from '../Pattern_Palette/General';

export interface PoodleColorPaletteRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POODLECOLORPALETTE_REGISTRY_INFO: PoodleColorPaletteRegistryInfo = {
  id: 'poodlecolorpalette',
  name: 'PoodleColorPalette',
  category: 'Registry',
  subModules: ["Texture_Palette","Pattern_Palette"]
};
