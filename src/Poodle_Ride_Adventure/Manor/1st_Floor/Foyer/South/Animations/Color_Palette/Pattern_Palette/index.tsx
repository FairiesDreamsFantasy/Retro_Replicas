import React from 'react';
import { FOYER_SOUTH_PATTERNS } from './General';
export * from './General';
export const Foyer_SouthPatternPaletteCard: React.FC = () => (
  <div className="p-2 bg-stone-900 border border-white/10 rounded text-xs font-mono text-stone-300">
    <span className="text-rose-400 font-bold">Pattern:</span> {FOYER_SOUTH_PATTERNS.active}
  </div>
);
