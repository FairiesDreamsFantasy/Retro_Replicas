import React, { useState } from 'react';
import { Terminal, Layers, ShieldCheck } from 'lucide-react';
import APMFreeDOSView from './Free-DOS';
import APMLinuxView from './Linux';

export type OpenSourceOSType = 'LINUX' | 'FREE_DOS';

export interface OpenSourceOSState {
  activeOS: OpenSourceOSType;
  detectedDistribution: string;
  kernelAbstractions: string[];
}

export const APMOpenSourceOSView: React.FC = () => {
  const [activeSubOS, setActiveSubOS] = useState<OpenSourceOSType>('LINUX');

  return (
    <div className="space-y-4">
      <div className="bg-slate-900 border border-teal-500/30 rounded-xl p-4 text-slate-100 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400 border border-teal-500/30">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Open-Source OS Detection & Subsystems</h3>
            <p className="text-xs text-slate-400">APM Subsystem: Open-Source_OS (Linux & FreeDOS)</p>
          </div>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => setActiveSubOS('LINUX')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all ${
              activeSubOS === 'LINUX'
                ? 'bg-teal-600 text-white shadow-lg shadow-teal-500/20'
                : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Linux Subsystem
          </button>
          <button
            onClick={() => setActiveSubOS('FREE_DOS')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all ${
              activeSubOS === 'FREE_DOS'
                ? 'bg-lime-600 text-white shadow-lg shadow-lime-500/20'
                : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            FreeDOS Subsystem
          </button>
        </div>
      </div>

      {activeSubOS === 'LINUX' && <APMLinuxView />}
      {activeSubOS === 'FREE_DOS' && <APMFreeDOSView />}
    </div>
  );
};

export default APMOpenSourceOSView;
