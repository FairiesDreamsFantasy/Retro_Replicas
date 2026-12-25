import React from 'react';
import { FOYER_EAST_DIMENSIONS } from './General';
export * from './General';
export const Foyer_EastDimensionsCard: React.FC = () => (
  <div className="p-3 bg-stone-900/80 border border-white/10 rounded-lg text-xs font-mono text-stone-300">
    <div className="text-pink-400 font-bold mb-1">FOYER_EAST DIMENSIONS</div>
    <div>Width: {FOYER_EAST_DIMENSIONS.widthFt} ft</div>
    <div>Length: {FOYER_EAST_DIMENSIONS.lengthFt} ft</div>
    <div>Height: {FOYER_EAST_DIMENSIONS.heightFt} ft</div>
  </div>
);
