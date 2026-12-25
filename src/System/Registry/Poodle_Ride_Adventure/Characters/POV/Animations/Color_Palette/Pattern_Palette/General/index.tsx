export interface POVPatternPaletteRegistryInfo {
  id: string;
  name: string;
  category: string;
  subModules: string[];
}

export const POVPATTERNPALETTE_REGISTRY_INFO: POVPatternPaletteRegistryInfo = {
  id: 'povpatternpalette',
  name: 'POVPatternPalette',
  category: 'Registry',
  subModules: []
};
