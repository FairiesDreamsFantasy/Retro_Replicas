import React from 'react';
import { Rabbit as DogIcon } from 'lucide-react';
import { POODLE_RIDE_ADVENTURE_REGISTRY_CATALOG } from './General';

export * from './General';
export * from './Landing_Page';
export * from './Play_Area';
export * from './Characters';
export * from './Sound';
export * from './Visuals';
export * from './Engine';
export * from './Keyboards_and_Controllers';
export * from './Index';

export const PoodleRideAdventureRegistryCard: React.FC = () => {
  return (
    <div className="bg-stone-900/60 border border-white/10 rounded-xl p-4 text-xs font-mono space-y-2">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 text-white font-bold">
          <DogIcon className="w-4 h-4 text-pink-400" />
          <span>{POODLE_RIDE_ADVENTURE_REGISTRY_CATALOG.title}</span>
        </div>
        <span className="text-[10px] bg-pink-500/20 text-pink-300 border border-pink-500/30 px-2 py-0.5 rounded">
          {POODLE_RIDE_ADVENTURE_REGISTRY_CATALOG.version}
        </span>
      </div>
      <div className="text-stone-400">Subsystems: <span className="text-stone-200">{POODLE_RIDE_ADVENTURE_REGISTRY_CATALOG.subsystems.join(', ')}</span></div>
    </div>
  );
};
