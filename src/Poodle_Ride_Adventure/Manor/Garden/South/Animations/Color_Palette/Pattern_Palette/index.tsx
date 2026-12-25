import React from 'react';
import { GARDEN_SOUTH_PATTERNS } from './General';
export * from './General';
export const Garden_SouthPatternPaletteCard: React.FC = () => (
  <div className="p-2 bg-stone-900 border border-white/10 rounded text-xs font-mono text-stone-300">
    <span className="text-rose-400 font-bold">Pattern:</span> {GARDEN_SOUTH_PATTERNS.active}
  </div>
);
