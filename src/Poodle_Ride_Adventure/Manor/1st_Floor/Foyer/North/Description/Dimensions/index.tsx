import React from 'react';
import { FOYER_NORTH_DIMENSIONS } from './General';
export * from './General';
export const Foyer_NorthDimensionsCard: React.FC = () => (
  <div className="p-3 bg-stone-900/80 border border-white/10 rounded-lg text-xs font-mono text-stone-300">
    <div className="text-pink-400 font-bold mb-1">FOYER_NORTH DIMENSIONS</div>
    <div>Width: {FOYER_NORTH_DIMENSIONS.widthFt} ft</div>
    <div>Length: {FOYER_NORTH_DIMENSIONS.lengthFt} ft</div>
    <div>Height: {FOYER_NORTH_DIMENSIONS.heightFt} ft</div>
  </div>
);
