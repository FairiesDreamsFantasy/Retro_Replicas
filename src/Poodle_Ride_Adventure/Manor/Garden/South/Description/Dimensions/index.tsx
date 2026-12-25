import React from 'react';
import { GARDEN_SOUTH_DIMENSIONS } from './General';
export * from './General';
export const Garden_SouthDimensionsCard: React.FC = () => (
  <div className="p-3 bg-stone-900/80 border border-white/10 rounded-lg text-xs font-mono text-stone-300">
    <div className="text-pink-400 font-bold mb-1">GARDEN_SOUTH DIMENSIONS</div>
    <div>Width: {GARDEN_SOUTH_DIMENSIONS.widthFt} ft</div>
    <div>Length: {GARDEN_SOUTH_DIMENSIONS.lengthFt} ft</div>
    <div>Height: {GARDEN_SOUTH_DIMENSIONS.heightFt} ft</div>
  </div>
);
