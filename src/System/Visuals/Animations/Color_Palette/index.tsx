import React from 'react';
export * from './General';
export * from './Pattern_Palette';
export * from './Texture_Palette';
export * from './Monochrome/Grayscale';
import { ColorPaletteGeneralDisplay } from './General';

export interface ColorPaletteViewProps {
  paletteName?: string;
  colors?: string[];
}

const defaultColors = ['#ffdae9', '#ff69b4', '#ffffff', '#222222', '#10b981', '#3b82f6', '#fbbf24'];

export const ColorPaletteControllerView: React.FC<ColorPaletteViewProps> = ({
  paletteName = 'Poodle Foyer & Garden Palette',
  colors = defaultColors
}) => {
  return (
    <div className="space-y-1">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        Master Color System & Harmony Engine
      </div>
      <ColorPaletteGeneralDisplay paletteName={paletteName} colors={colors} />
    </div>
  );
};
