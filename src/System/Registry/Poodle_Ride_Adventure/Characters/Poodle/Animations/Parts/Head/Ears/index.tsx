import React from 'react';
import { POODLEEARS_REGISTRY_INFO } from './General';
export * from './Left';
export * from './Right';

export * from './General';

export const PoodleEarsRegistryCard: React.FC = () => {
  return (
    <div className="p-2.5 bg-stone-900/60 border border-white/10 rounded-lg text-xs font-mono">
      <div className="text-pink-400 font-bold">{POODLEEARS_REGISTRY_INFO.name}</div>
      <div className="text-stone-400 text-[10px]">Submodules: {POODLEEARS_REGISTRY_INFO.subModules.join(', ') || 'None'}</div>
    </div>
  );
};
