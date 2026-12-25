import React, { useState } from 'react';
import {
  SubsystemCategoryKey,
  SubsystemModuleInfo,
  CORE_SYSTEM_REGISTRY,
  getAllRegisteredModules,
  getModulesByCategory,
  SubsystemModuleCard
} from './General';

export * from './General';

export interface SystemRegistryViewProps {
  onSelectModule?: (module: SubsystemModuleInfo) => void;
}

export const SystemRegistryView: React.FC<SystemRegistryViewProps> = ({
  onSelectModule
}) => {
  const [selectedCategory, setSelectedCategory] = useState<SubsystemCategoryKey | 'ALL'>('ALL');
  const allModules = getAllRegisteredModules();

  const categories: (SubsystemCategoryKey | 'ALL')[] = [
    'ALL',
    'Landing_Page',
    'Poodle_Ride_Adventure',
    'AI',
    'Local_Storage',
    'Sound',
    'Visuals',
    'Engine',
    'Keyboards_and_Controllers/Keyboard',
    'Accessibility'
  ];

  const displayedModules = selectedCategory === 'ALL'
    ? allModules
    : getModulesByCategory(selectedCategory);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center flex-wrap gap-2">
        <div>
          <div className="text-white font-bold text-sm">System Subsystem Registry</div>
          <div className="text-[10px] text-stone-400 uppercase tracking-wider font-bold">
            {allModules.length} Subsystems Active & Certified
          </div>
        </div>
        <div className="flex gap-1 overflow-x-auto pb-1 max-w-full">
          {categories.map(cat => {
            const label = cat === 'ALL' ? 'ALL' : cat.split('/').pop();
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-emerald-500 text-stone-950'
                    : 'bg-stone-900 text-stone-400 hover:text-white'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto pr-1">
        {displayedModules.map(mod => (
          <SubsystemModuleCard
            key={mod.id}
            module={mod}
            onInspect={onSelectModule}
          />
        ))}
      </div>
    </div>
  );
};
