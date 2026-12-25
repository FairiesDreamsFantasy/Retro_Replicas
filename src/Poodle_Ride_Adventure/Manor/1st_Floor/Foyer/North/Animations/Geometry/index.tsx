import React from 'react';
import { FOYER_NORTH_GEOMETRY } from './General';
export * from './General';
export const Foyer_NorthGeometryCard: React.FC = () => (
  <div className="p-2 bg-stone-900 border border-white/10 rounded text-xs font-mono text-stone-300">
    <span className="text-cyan-400 font-bold">Geometry:</span> {FOYER_NORTH_GEOMETRY.bounds}
  </div>
);
