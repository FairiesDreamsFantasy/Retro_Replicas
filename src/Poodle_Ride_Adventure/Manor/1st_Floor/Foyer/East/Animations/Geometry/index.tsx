import React from 'react';
import { FOYER_EAST_GEOMETRY } from './General';
export * from './General';
export const Foyer_EastGeometryCard: React.FC = () => (
  <div className="p-2 bg-stone-900 border border-white/10 rounded text-xs font-mono text-stone-300">
    <span className="text-cyan-400 font-bold">Geometry:</span> {FOYER_EAST_GEOMETRY.bounds}
  </div>
);
