import React from 'react';
import { GARDEN_SOUTH_2D_SPECS } from './General';
export * from './General';
export const Garden_South2DRendererCard: React.FC = () => (
  <div className="p-2 bg-stone-900 border border-white/10 rounded text-xs font-mono text-stone-300">
    <span className="text-pink-400 font-bold">2D Layer:</span> {GARDEN_SOUTH_2D_SPECS.layerMode}
  </div>
);
