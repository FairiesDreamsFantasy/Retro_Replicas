import React from 'react';
import { POODLE_ADVENTURE_ITEMS } from './General';
export * from './General';

export const ItemsOverviewCard: React.FC = () => (
  <div className="p-3 bg-stone-900/90 border border-white/10 rounded-lg text-xs font-mono text-stone-300">
    <div className="text-pink-400 font-bold mb-2">POODLE ADVENTURE ITEMS CATALOG</div>
    <div className="space-y-1">
      {POODLE_ADVENTURE_ITEMS.map(item => (
        <div key={item.id} className="flex justify-between border-b border-white/5 pb-1">
          <span className="text-white">{item.name}</span>
          <span className="text-stone-400">{item.type}</span>
        </div>
      ))}
    </div>
  </div>
);
