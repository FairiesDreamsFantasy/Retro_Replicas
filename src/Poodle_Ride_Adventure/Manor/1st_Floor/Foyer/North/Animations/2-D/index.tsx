import React from 'react';
import { FOYER_NORTH_2D_SPECS } from './General';
export * from './General';
export const Foyer_North2DRendererCard: React.FC = () => (
  <div className="p-2 bg-stone-900 border border-white/10 rounded text-xs font-mono text-stone-300">
    <span className="text-pink-400 font-bold">2D Layer:</span> {FOYER_NORTH_2D_SPECS.layerMode}
  </div>
);
