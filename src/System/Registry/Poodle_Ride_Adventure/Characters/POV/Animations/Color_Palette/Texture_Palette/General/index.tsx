export interface POVTexturePaletteRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POVTEXTUREPALETTE_REGISTRY_INFO: POVTexturePaletteRegistryInfo = {
  id: 'povtexturepalette',
  name: 'POVTexturePalette',
  category: 'Registry',
  subModules: []
};
