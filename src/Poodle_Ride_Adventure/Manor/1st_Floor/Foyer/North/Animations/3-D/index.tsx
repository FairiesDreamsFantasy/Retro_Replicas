import React from 'react';
import { FOYER_NORTH_3D_SPECS } from './General';
export * from './General';
export const Foyer_North3DRendererCard: React.FC = () => (
  <div className="p-2 bg-stone-900 border border-white/10 rounded text-xs font-mono text-stone-300">
    <span className="text-purple-400 font-bold">3D Perspective:</span> {FOYER_NORTH_3D_SPECS.projection}
  </div>
);
