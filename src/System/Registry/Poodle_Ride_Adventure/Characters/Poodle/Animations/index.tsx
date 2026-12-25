import React from 'react';
import { POODLEANIMATIONS_REGISTRY_INFO } from './General';
export * from './2-D';
export * from './3-D';
export * from './Polygons';
export * from './Pixelations';
export * from './Geometry';
export * from './Color_Palette';
export * from './Parts';

export * from './General';

export const PoodleAnimationsRegistryCard: React.FC = () => {
  return (
    <div className="p-2.5 bg-stone-900/60 border border-white/10 rounded-lg text-xs font-mono">
      <div className="text-pink-400 font-bold">{POODLEANIMATIONS_REGISTRY_INFO.name}</div>
      <div className="text-stone-400 text-[10px]">Submodules: {POODLEANIMATIONS_REGISTRY_INFO.subModules.join(', ') || 'None'}</div>
    </div>
  );
};
