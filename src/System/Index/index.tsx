import React from 'react';
import { SystemRegistryList, SystemRegistryItem } from './General';
import { SystemRegistryView } from '../Registry';

export * from './General';

export interface SystemIndexViewProps {
  items?: SystemRegistryItem[];
  onSelectCategory?: (category: string) => void;
  onSelectModule?: (moduleId: string) => void;
}

export const SystemIndexView: React.FC<SystemIndexViewProps> = ({
  items,
  onSelectCategory,
  onSelectModule
}) => {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">
          System Master Index & Central Subsystem Dispatcher
        </div>
      </div>
      <SystemRegistryList
        items={items}
        onSelectCategory={onSelectCategory}
        onSelectModule={onSelectModule}
      />
    </div>
  );
};
