import React from 'react';
import { FOYER_SOUTH_DIMENSIONS } from './General';
export * from './General';
export const Foyer_SouthDimensionsCard: React.FC = () => (
  <div className="p-3 bg-stone-900/80 border border-white/10 rounded-lg text-xs font-mono text-stone-300">
    <div className="text-pink-400 font-bold mb-1">FOYER_SOUTH DIMENSIONS</div>
    <div>Width: {FOYER_SOUTH_DIMENSIONS.widthFt} ft</div>
    <div>Length: {FOYER_SOUTH_DIMENSIONS.lengthFt} ft</div>
    <div>Height: {FOYER_SOUTH_DIMENSIONS.heightFt} ft</div>
  </div>
);
