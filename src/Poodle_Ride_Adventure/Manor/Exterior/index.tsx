import React from 'react';
import { EXTERIOR_SPECS } from './General';
export * from './General';
export * from './Description';
export * from './Animations';

export const ManorExteriorView: React.FC = () => (
  <div className="p-4 bg-stone-900/90 border border-white/10 rounded-xl text-xs font-mono text-stone-300">
    <div className="text-pink-400 font-bold text-sm mb-1">{EXTERIOR_SPECS.title}</div>
    <p className="text-stone-400 mb-2">{EXTERIOR_SPECS.description}</p>
  </div>
);
