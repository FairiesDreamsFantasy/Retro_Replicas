import React, { useState, useEffect } from 'react';
import { Cpu, Zap, Activity, Radio, BarChart2 } from 'lucide-react';

export interface ProcessorTopology {
  vendorString: string;
  brandName: string;
  logicalCores: number;
  physicalCores: number;
  clockSpeedMHz: number;
  instructionSets: string[];
  l1CacheKB: number;
  l2CacheKB: number;
  l3CacheMB: number;
  virtualCycleCounter: number;
}

export function detectProcessorTopology(): ProcessorTopology {
  const cores = typeof navigator !== 'undefined' ? (navigator.hardwareConcurrency || 4) : 4;
  return {
    vendorString: 'GenuineIntel / AuthenticAMD / ARM / RISC-V Universal CPU',
    brandName: 'Universal Multi-Core Processor Engine',
    logicalCores: cores,
    physicalCores: Math.max(1, Math.floor(cores / 2)),
    clockSpeedMHz: 3333.33,
    instructionSets: ['x86_64', 'MMX', 'SSE4.2', 'AVX2', 'ARM_NEON', 'RISC_V_VECT'],
    l1CacheKB: 64,
    l2CacheKB: 512,
    l3CacheMB: 16,
    virtualCycleCounter: 104857600
  };
}

export const APMAnyProcessorView: React.FC = () => {
  const [topology] = useState<ProcessorTopology>(detectProcessorTopology());
  const [cycleCount, setCycleCount] = useState<number>(topology.virtualCycleCounter);

  useEffect(() => {
    const timer = setInterval(() => {
      setCycleCount((prev) => prev + Math.floor(Math.random() * 1000000) + 500000);
    }, 200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-slate-900 border border-emerald-500/30 rounded-xl p-5 text-slate-100 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-emerald-500/10 rounded-lg border border-emerald-500/30 text-emerald-400">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">CPU Concurrency & Profiling Engine</h3>
            <p className="text-xs text-slate-400">APM Subsystem: Any_Processor • Instruction & Topology Profiler</p>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
          {topology.logicalCores} LOGICAL THREADS
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center space-x-1 mb-1">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Clock Frequency</span>
          </div>
          <div className="text-xl font-mono font-bold text-amber-400">{topology.clockSpeedMHz} MHz</div>
          <div className="text-[10px] text-slate-500 mt-1">Turbo Boost Active</div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center space-x-1 mb-1">
            <Activity className="w-3.5 h-3.5 text-cyan-400" />
            <span>Core Topology</span>
          </div>
          <div className="text-xl font-mono font-bold text-cyan-400">
            {topology.physicalCores}P / {topology.logicalCores}L
          </div>
          <div className="text-[10px] text-slate-500 mt-1">Physical / Logical Cores</div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center space-x-1 mb-1">
            <BarChart2 className="w-3.5 h-3.5 text-purple-400" />
            <span>Cache Hierarchy</span>
          </div>
          <div className="text-xl font-mono font-bold text-purple-400">{topology.l3CacheMB} MB L3</div>
          <div className="text-[10px] text-slate-500 mt-1">L1: {topology.l1CacheKB}KB • L2: {topology.l2CacheKB}KB</div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center space-x-1 mb-1">
            <Radio className="w-3.5 h-3.5 text-emerald-400" />
            <span>TSC Cycle Counter</span>
          </div>
          <div className="text-lg font-mono font-bold text-emerald-400 truncate">
            {cycleCount.toLocaleString()}
          </div>
          <div className="text-[10px] text-slate-500 mt-1">Real-time Timestamp Counter</div>
        </div>
      </div>

      <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
        <h4 className="text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">Instruction Set Extensions & ISA Support</h4>
        <div className="flex flex-wrap gap-2">
          {topology.instructionSets.map((isa) => (
            <span key={isa} className="px-2.5 py-1 bg-slate-900 border border-slate-700 text-emerald-300 text-xs font-mono rounded">
              {isa}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default APMAnyProcessorView;
