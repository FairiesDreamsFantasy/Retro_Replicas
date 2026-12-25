import React from 'react';
import { GARDEN_NORTH_DIMENSIONS } from './General';
export * from './General';
export const Garden_NorthDimensionsCard: React.FC = () => (
  <div className="p-3 bg-stone-900/80 border border-white/10 rounded-lg text-xs font-mono text-stone-300">
    <div className="text-pink-400 font-bold mb-1">GARDEN_NORTH DIMENSIONS</div>
    <div>Width: {GARDEN_NORTH_DIMENSIONS.widthFt} ft</div>
    <div>Length: {GARDEN_NORTH_DIMENSIONS.lengthFt} ft</div>
    <div>Height: {GARDEN_NORTH_DIMENSIONS.heightFt} ft</div>
  </div>
);
