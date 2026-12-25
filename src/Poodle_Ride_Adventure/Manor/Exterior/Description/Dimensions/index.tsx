import React from 'react';
import { EXTERIOR_DIMENSIONS } from './General';
export * from './General';
export const ExteriorDimensionsCard: React.FC = () => (
  <div className="p-3 bg-stone-900/80 border border-white/10 rounded-lg text-xs font-mono text-stone-300">
    <div className="text-pink-400 font-bold mb-1">EXTERIOR DIMENSIONS</div>
    <div>Width: {EXTERIOR_DIMENSIONS.widthFt} ft</div>
    <div>Length: {EXTERIOR_DIMENSIONS.lengthFt} ft</div>
    <div>Height: {EXTERIOR_DIMENSIONS.heightFt} ft</div>
  </div>
);
