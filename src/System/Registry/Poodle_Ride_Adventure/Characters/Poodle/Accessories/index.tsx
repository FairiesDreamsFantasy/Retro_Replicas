import React from 'react';
import { POODLEACCESSORIES_REGISTRY_INFO } from './General';
export * from './Tiara';
export * from './Collar';

export * from './General';

export const PoodleAccessoriesRegistryCard: React.FC = () => {
  return (
    <div className="p-2.5 bg-stone-900/60 border border-white/10 rounded-lg text-xs font-mono">
      <div className="text-pink-400 font-bold">{POODLEACCESSORIES_REGISTRY_INFO.name}</div>
      <div className="text-stone-400 text-[10px]">Submodules: {POODLEACCESSORIES_REGISTRY_INFO.subModules.join(', ') || 'None'}</div>
    </div>
  );
};
