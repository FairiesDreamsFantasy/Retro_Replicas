import React from 'react';
import { POODLEFRONTLEFTLEG_REGISTRY_INFO } from './General';
export * from './Paw';

export * from './General';

export const PoodleFrontLeftLegRegistryCard: React.FC = () => {
  return (
    <div className="p-2.5 bg-stone-900/60 border border-white/10 rounded-lg text-xs font-mono">
      <div className="text-pink-400 font-bold">{POODLEFRONTLEFTLEG_REGISTRY_INFO.name}</div>
      <div className="text-stone-400 text-[10px]">Submodules: {POODLEFRONTLEFTLEG_REGISTRY_INFO.subModules.join(', ') || 'None'}</div>
    </div>
  );
};
