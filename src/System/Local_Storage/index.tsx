import React from 'react';
import { IndexedDBView } from './Indexed_DB';
import { Database, ShieldCheck } from 'lucide-react';

export * from './General';
export * from './Indexed_DB';

export const LocalStorageSystemView: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Database className="w-5 h-5 text-emerald-400" />
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            Local Storage & IndexedDB Subsystem
          </h3>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          <ShieldCheck className="w-3 h-3" />
          <span>OFFLINE-FIRST PERSISTENCE</span>
        </div>
      </div>

      <IndexedDBView />
    </div>
  );
};
