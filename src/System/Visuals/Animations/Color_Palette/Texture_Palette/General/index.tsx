import React from 'react';

export interface TexturePaletteGeneralProps {
  textures: string[];
  filtering: string;
}

export const TexturePaletteDisplay: React.FC<TexturePaletteGeneralProps> = ({
  textures,
  filtering
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg flex justify-between text-xs font-mono text-stone-400">
      <span>TEXTURES: <strong className="text-white">{textures.length} Loaded</strong></span>
      <span>FILTERING: <strong className="text-pink-400">{filtering}</strong></span>
    </div>
  );
};
