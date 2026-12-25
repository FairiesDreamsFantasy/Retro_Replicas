import React from 'react';
import { FOYER_WEST_POLYGONS } from './General';
export * from './General';
export const Foyer_WestPolygonsCard: React.FC = () => (
  <div className="p-2 bg-stone-900 border border-white/10 rounded text-xs font-mono text-stone-300">
    <span className="text-amber-400 font-bold">Polygons:</span> {FOYER_WEST_POLYGONS.count} vertex points
  </div>
);
