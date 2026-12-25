import React from 'react';
import { POODLE2D_REGISTRY_INFO } from './General';


export * from './General';

export const Poodle2DRegistryCard: React.FC = () => {
  return (
    <div className="p-2.5 bg-stone-900/60 border border-white/10 rounded-lg text-xs font-mono">
      <div className="text-pink-400 font-bold">{POODLE2D_REGISTRY_INFO.name}</div>
      <div className="text-stone-400 text-[10px]">Submodules: {POODLE2D_REGISTRY_INFO.subModules.join(', ') || 'None'}</div>
    </div>
  );
};
