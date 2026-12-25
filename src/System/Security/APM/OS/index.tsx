import React, { useState } from 'react';
import { Monitor, Layers } from 'lucide-react';
import APMMSDOSView from './MSDOS';

export type OSType = 'MSDOS' | 'WINDOWS_9X' | 'RETRO_UNIX';

export interface OSClassification {
  osType: OSType;
  architectureBits: 16 | 32 | 64;
  description: string;
}

export const APMOSView: React.FC = () => {
  const [activeOS, setActiveOS] = useState<OSType>('MSDOS');

  return (
    <div className="space-y-4">
      <div className="bg-slate-900 border border-amber-500/30 rounded-xl p-4 text-slate-100 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400 border border-amber-500/30">
            <Monitor className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Extended Operating Systems Subsystem</h3>
            <p className="text-xs text-slate-400">APM Subsystem: OS (MS-DOS, Legacy Windows, Retro UNIX)</p>
          </div>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => setActiveOS('MSDOS')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all ${
              activeOS === 'MSDOS'
                ? 'bg-amber-600 text-white shadow-lg shadow-amber-500/20'
                : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            MS-DOS Subsystem
          </button>
        </div>
      </div>

      {activeOS === 'MSDOS' && <APMMSDOSView />}
    </div>
  );
};

export default APMOSView;
