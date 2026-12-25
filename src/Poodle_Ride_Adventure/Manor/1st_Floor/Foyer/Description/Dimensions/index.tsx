import React from 'react';
import { FOYER_DIMENSIONS } from './General';
export * from './General';
export const FoyerDimensionsCard: React.FC = () => (
  <div className="p-3 bg-stone-900/80 border border-white/10 rounded-lg text-xs font-mono text-stone-300">
    <div className="text-pink-400 font-bold mb-1">FOYER DIMENSIONS</div>
    <div>Width: {FOYER_DIMENSIONS.widthFt} ft</div>
    <div>Length: {FOYER_DIMENSIONS.lengthFt} ft</div>
    <div>Height: {FOYER_DIMENSIONS.heightFt} ft</div>
  </div>
);
