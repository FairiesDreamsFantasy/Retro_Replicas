import React from 'react';
import { POODLECHARACTERSREGISTRY_REGISTRY_INFO } from './General';
export * from './Poodle';
export * from './POV';

export * from './General';

export const PoodleCharactersRegistryRegistryCard: React.FC = () => {
  return (
    <div className="p-2.5 bg-stone-900/60 border border-white/10 rounded-lg text-xs font-mono">
      <div className="text-pink-400 font-bold">{POODLECHARACTERSREGISTRY_REGISTRY_INFO.name}</div>
      <div className="text-stone-400 text-[10px]">Submodules: {POODLECHARACTERSREGISTRY_REGISTRY_INFO.subModules.join(', ') || 'None'}</div>
    </div>
  );
};
