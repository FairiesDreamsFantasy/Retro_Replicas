import React, { useState, useEffect } from 'react';
import { Database, HardDrive, CheckCircle2, RefreshCw } from 'lucide-react';
import { systemIndexedDB, STORE_SETTINGS, STORE_SAVES } from './General';

export * from './General';

export const IndexedDBView: React.FC = () => {
  const [status, setStatus] = useState<'initializing' | 'connected' | 'error'>('initializing');
  const [settingKeys, setSettingKeys] = useState<string[]>([]);
  const [saveKeys, setSaveKeys] = useState<string[]>([]);

  const refreshInfo = async () => {
    try {
      await systemIndexedDB.init();
      const sKeys = await systemIndexedDB.getAllKeys(STORE_SETTINGS);
      const svKeys = await systemIndexedDB.getAllKeys(STORE_SAVES);
      setSettingKeys(sKeys);
      setSaveKeys(svKeys);
      setStatus('connected');
    } catch (e) {
      console.error(e);
      setStatus('error');
    }
  };

  useEffect(() => {
    refreshInfo();
  }, []);

  return (
    <div className="bg-stone-900/60 border border-white/10 rounded-xl p-4 text-xs font-mono space-y-3">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 text-emerald-400 font-bold">
          <Database className="w-4 h-4" />
          <span>System IndexedDB Persistence Matrix</span>
        </div>
        <button
          onClick={refreshInfo}
          className="p-1 hover:bg-white/10 rounded text-stone-400 hover:text-white transition-colors"
          title="Refresh Data"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 text-stone-300">
        <div className="bg-black/40 p-2.5 rounded border border-white/5 space-y-1">
          <div className="text-[10px] text-stone-500 uppercase tracking-widest font-bold flex items-center gap-1">
            <HardDrive className="w-3 h-3 text-emerald-400" />
            <span>Store: {STORE_SETTINGS}</span>
          </div>
          <div className="text-white font-bold">{settingKeys.length} records indexed</div>
          <div className="text-[10px] text-stone-400 truncate">
            {settingKeys.join(', ') || 'No custom keys stored'}
          </div>
        </div>

        <div className="bg-black/40 p-2.5 rounded border border-white/5 space-y-1">
          <div className="text-[10px] text-stone-500 uppercase tracking-widest font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-cyan-400" />
            <span>Status: {status.toUpperCase()}</span>
          </div>
          <div className="text-white font-bold">{saveKeys.length} game save records</div>
          <div className="text-[10px] text-stone-400 truncate">
            {saveKeys.join(', ') || 'Zero-latency local cache active'}
          </div>
        </div>
      </div>
    </div>
  );
};
