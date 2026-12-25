import React from 'react';
import { FOYER_SOUTH_TEXTURES } from './General';
export * from './General';
export const Foyer_SouthTexturePaletteCard: React.FC = () => (
  <div className="p-2 bg-stone-900 border border-white/10 rounded text-xs font-mono text-stone-300">
    <span className="text-indigo-400 font-bold">Texture:</span> {FOYER_SOUTH_TEXTURES.material}
  </div>
);
