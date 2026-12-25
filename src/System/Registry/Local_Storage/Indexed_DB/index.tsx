import React from 'react';
import { Database, Shield } from 'lucide-react';
import { INDEXED_DB_MODULE_INFO } from './General';

export * from './General';

export const IndexedDBRegistryCard: React.FC = () => {
  return (
    <div className="bg-stone-900/60 border border-white/10 rounded-xl p-4 text-xs font-mono space-y-2">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 text-white font-bold">
          <Database className="w-4 h-4 text-emerald-400" />
          <span>{INDEXED_DB_MODULE_INFO.name}</span>
        </div>
        <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded">
          {INDEXED_DB_MODULE_INFO.version}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2 text-stone-400 pt-1">
        <div>Driver: <span className="text-stone-200">{INDEXED_DB_MODULE_INFO.driver}</span></div>
        <div>Capacity: <span className="text-stone-200">{INDEXED_DB_MODULE_INFO.maxCapacity}</span></div>
        <div>Object Stores: <span className="text-stone-200">{INDEXED_DB_MODULE_INFO.stores.join(', ')}</span></div>
        <div className="flex items-center gap-1 text-emerald-400">
          <Shield className="w-3 h-3" />
          <span>Zero-Spike Execution: Verified</span>
        </div>
      </div>
    </div>
  );
};
