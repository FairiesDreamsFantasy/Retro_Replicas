import React from 'react';
import { GARDEN_WEST_PIXELATIONS } from './General';
export * from './General';
export const Garden_WestPixelationsCard: React.FC = () => (
  <div className="p-2 bg-stone-900 border border-white/10 rounded text-xs font-mono text-stone-300">
    <span className="text-emerald-400 font-bold">Pixel Density:</span> {GARDEN_WEST_PIXELATIONS.density}
  </div>
);
