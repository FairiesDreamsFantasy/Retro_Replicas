export * from '../Texture_Palette/General';
export * from '../Pattern_Palette/General';

export interface POVColorPaletteRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POVCOLORPALETTE_REGISTRY_INFO: POVColorPaletteRegistryInfo = {
  id: 'povcolorpalette',
  name: 'POVColorPalette',
  category: 'Registry',
  subModules: ["Texture_Palette","Pattern_Palette"]
};
