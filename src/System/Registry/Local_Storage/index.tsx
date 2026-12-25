import React from 'react';
import { Database } from 'lucide-react';
import { IndexedDBRegistryCard } from './Indexed_DB';

export * from './General';
export * from './Indexed_DB';

export const LocalStorageRegistryView: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 pb-2 border-b border-white/10">
        <Database className="w-5 h-5 text-emerald-400" />
        <h3 className="text-sm font-bold text-white uppercase tracking-wider">
          Registry: Local Storage Subsystems
        </h3>
      </div>
      <IndexedDBRegistryCard />
    </div>
  );
};
