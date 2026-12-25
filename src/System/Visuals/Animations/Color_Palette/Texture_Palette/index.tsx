import React from 'react';
export * from './General';
import { TexturePaletteDisplay } from './General';

export interface TexturePaletteViewProps {
  textures?: string[];
  filtering?: string;
}

const defaultTextures = ['Grass Blades', 'Marble Floor Specular', 'Wood Fence Grain', 'Fur Sheen'];

export const TexturePaletteControllerView: React.FC<TexturePaletteViewProps> = ({
  textures = defaultTextures,
  filtering = 'Trilinear Anisotropic'
}) => {
  return (
    <div className="space-y-1">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        Procedural Texture & Surface Sampler
      </div>
      <TexturePaletteDisplay textures={textures} filtering={filtering} />
    </div>
  );
};
