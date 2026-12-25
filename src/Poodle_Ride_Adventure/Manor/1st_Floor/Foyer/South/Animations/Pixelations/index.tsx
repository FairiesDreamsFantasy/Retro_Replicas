import React from 'react';
import { FOYER_SOUTH_PIXELATIONS } from './General';
export * from './General';
export const Foyer_SouthPixelationsCard: React.FC = () => (
  <div className="p-2 bg-stone-900 border border-white/10 rounded text-xs font-mono text-stone-300">
    <span className="text-emerald-400 font-bold">Pixel Density:</span> {FOYER_SOUTH_PIXELATIONS.density}
  </div>
);
