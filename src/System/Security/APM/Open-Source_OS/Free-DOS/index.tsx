import React, { useState } from 'react';
import { Terminal, Cpu, HardDrive, Layers, CheckSquare } from 'lucide-react';

export interface FreeDOSMemoryModel {
  conventionalKB: number;   // 640 KB Max
  upperMemoryBlocksKB: number; // UMB 128 KB
  highMemoryAreaKB: number;    // HMA 64 KB
  extendedMemoryMB: number;    // XMS 32 MB
  expandedMemoryMB: number;    // EMS 16 MB (LIM EMS 4.0)
}

export interface FreeDOSProfile {
  version: string;
  kernelBuild: string;
  shell: string;
  memoryModel: FreeDOSMemoryModel;
  loadedDrivers: string[];
  interruptVectors: Record<string, string>;
}

export const DEFAULT_FREEDOS_PROFILE: FreeDOSProfile = {
  version: 'FreeDOS 1.3 Universal APM Edition',
  kernelBuild: 'Kernel 2043 (FAT32 support, 386+)',
  shell: 'FreeCOM 0.85a',
  memoryModel: {
    conventionalKB: 640,
    upperMemoryBlocksKB: 128,
    highMemoryAreaKB: 64,
    extendedMemoryMB: 32,
    expandedMemoryMB: 16
  },
  loadedDrivers: [
    'HIMEMX.EXE (XMS 3.0 Manager)',
    'EMM386.EXE (EMS / UMB Provider)',
    'CTMOUSE.EXE (CuteMouse v2.1b)',
    'SHSUCDX.COM (CD-ROM Redirector)',
    'VESA32.SYS (Linear Framebuffer Bridge)'
  ],
  interruptVectors: {
    'INT 10h': 'VESA / Video BIOS Services',
    'INT 13h': 'Direct Disk & ATA I/O Driver',
    'INT 16h': 'BIOS Keyboard Interface',
    'INT 21h': 'DOS System Services & API',
    'INT 33h': 'MS-Mouse Driver Interrupt Vector'
  }
};

export const APMFreeDOSView: React.FC = () => {
  const [profile] = useState<FreeDOSProfile>(DEFAULT_FREEDOS_PROFILE);

  return (
    <div className="bg-slate-900 border border-lime-500/30 rounded-xl p-5 text-slate-100 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-lime-500/10 rounded-lg border border-lime-500/30 text-lime-400">
            <Terminal className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">FreeDOS Open-Source Subsystem</h3>
            <p className="text-xs text-slate-400">APM Subsystem: Open-Source_OS/Free-DOS • 16-Bit Real/Protected Mode</p>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-lime-500/20 text-lime-300 border border-lime-500/40">
          {profile.version}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400 mb-1">Conventional Memory</div>
          <div className="text-xl font-mono font-bold text-lime-400">{profile.memoryModel.conventionalKB} KB</div>
          <div className="text-[10px] text-slate-500 mt-1">DOS 640KB Base Memory Limit</div>
        </div>

        <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400 mb-1">XMS / Extended Memory</div>
          <div className="text-xl font-mono font-bold text-cyan-400">{profile.memoryModel.extendedMemoryMB} MB</div>
          <div className="text-[10px] text-slate-500 mt-1">HIMEMX.EXE XMS 3.0 Standard</div>
        </div>

        <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400 mb-1">EMS / Expanded Memory</div>
          <div className="text-xl font-mono font-bold text-purple-400">{profile.memoryModel.expandedMemoryMB} MB</div>
          <div className="text-[10px] text-slate-500 mt-1">EMM386 Page Frame 4.0</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
          <h4 className="text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">Loaded TSR Drivers & Modules</h4>
          <ul className="space-y-1 font-mono text-xs">
            {profile.loadedDrivers.map((drv, i) => (
              <li key={i} className="flex items-center space-x-2 text-lime-300">
                <CheckSquare className="w-3.5 h-3.5 text-lime-500 shrink-0" />
                <span>{drv}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
          <h4 className="text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">DOS Interrupt Vector Table (IVT)</h4>
          <div className="space-y-1 font-mono text-xs">
            {Object.entries(profile.interruptVectors).map(([vector, desc]) => (
              <div key={vector} className="flex justify-between border-b border-slate-900 pb-1">
                <span className="text-lime-400 font-bold">{vector}</span>
                <span className="text-slate-400">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default APMFreeDOSView;
