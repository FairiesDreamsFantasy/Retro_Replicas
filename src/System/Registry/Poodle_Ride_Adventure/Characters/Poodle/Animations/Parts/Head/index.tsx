import React from 'react';
import { POODLEHEAD_REGISTRY_INFO } from './General';
export * from './Ears';
export * from './Eyes';
export * from './Nose';

export * from './General';

export const PoodleHeadRegistryCard: React.FC = () => {
  return (
    <div className="p-2.5 bg-stone-900/60 border border-white/10 rounded-lg text-xs font-mono">
      <div className="text-pink-400 font-bold">{POODLEHEAD_REGISTRY_INFO.name}</div>
      <div className="text-stone-400 text-[10px]">Submodules: {POODLEHEAD_REGISTRY_INFO.subModules.join(', ') || 'None'}</div>
    </div>
  );
};
