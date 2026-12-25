import React, { useState } from 'react';
import { Monitor, Cpu, HardDrive, Volume2, Sliders, CheckSquare } from 'lucide-react';

export interface MSDOSConfig {
  versionString: string;       // e.g. "MS-DOS 6.22"
  blastEnvString: string;      // e.g. "SET BLASTER=A220 I5 D1 T6 P330"
  dosHigh: boolean;
  filesLimit: number;
  buffersLimit: number;
  realModeRegisters: {
    CS: string;
    DS: string;
    SS: string;
    ES: string;
    IP: string;
  };
  configSysDirectives: string[];
}

export const DEFAULT_MSDOS_CONFIG: MSDOSConfig = {
  versionString: 'MS-DOS Version 6.22 (Revision 0)',
  blastEnvString: 'SET BLASTER=A220 I5 D1 T6 P330',
  dosHigh: true,
  filesLimit: 40,
  buffersLimit: 30,
  realModeRegisters: {
    CS: '0x1A4F',
    DS: '0x2B10',
    SS: '0x2B10',
    ES: '0xA000', // Video segment
    IP: '0x0100'  // COM executable offset
  },
  configSysDirectives: [
    'DEVICE=C:\\DOS\\HIMEM.SYS',
    'DEVICE=C:\\DOS\\EMM386.EXE RAM 4096',
    'DOS=HIGH,UMB',
    'FILES=40',
    'BUFFERS=30',
    'LASTDRIVE=Z'
  ]
};

export const APMMSDOSView: React.FC = () => {
  const [dosConfig] = useState<MSDOSConfig>(DEFAULT_MSDOS_CONFIG);

  return (
    <div className="bg-slate-900 border border-amber-500/30 rounded-xl p-5 text-slate-100 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-amber-500/10 rounded-lg border border-amber-500/30 text-amber-400">
            <Monitor className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">MS-DOS Legacy Operating System Subsystem</h3>
            <p className="text-xs text-slate-400">APM Subsystem: OS/MSDOS • Real-Mode 16-Bit Architecture</p>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
          {dosConfig.versionString}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center space-x-1 mb-1">
            <Volume2 className="w-3.5 h-3.5 text-amber-400" />
            <span>Sound Blaster Environment</span>
          </div>
          <div className="text-xs font-mono font-bold text-amber-300">{dosConfig.blastEnvString}</div>
          <div className="text-[10px] text-slate-500 mt-1">Address 220h, IRQ 5, DMA 1</div>
        </div>

        <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center space-x-1 mb-1">
            <Sliders className="w-3.5 h-3.5 text-cyan-400" />
            <span>File Handles & Buffers</span>
          </div>
          <div className="text-sm font-mono font-bold text-cyan-300">
            FILES={dosConfig.filesLimit} • BUFFERS={dosConfig.buffersLimit}
          </div>
          <div className="text-[10px] text-slate-500 mt-1">DOS=HIGH,UMB Active</div>
        </div>

        <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center space-x-1 mb-1">
            <Cpu className="w-3.5 h-3.5 text-purple-400" />
            <span>Video Segment Base</span>
          </div>
          <div className="text-sm font-mono font-bold text-purple-300">
            {dosConfig.realModeRegisters.ES}:0000 (VGA 320x200 256c)
          </div>
          <div className="text-[10px] text-slate-500 mt-1">Mode 13h Framebuffer</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
          <h4 className="text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">Real-Mode Segment Registers</h4>
          <div className="grid grid-cols-2 gap-2 font-mono text-xs">
            <div className="bg-slate-900 px-2 py-1 rounded border border-slate-800 flex justify-between">
              <span className="text-slate-500">CS:</span>
              <span className="text-amber-400 font-bold">{dosConfig.realModeRegisters.CS}</span>
            </div>
            <div className="bg-slate-900 px-2 py-1 rounded border border-slate-800 flex justify-between">
              <span className="text-slate-500">DS:</span>
              <span className="text-amber-400 font-bold">{dosConfig.realModeRegisters.DS}</span>
            </div>
            <div className="bg-slate-900 px-2 py-1 rounded border border-slate-800 flex justify-between">
              <span className="text-slate-500">SS:</span>
              <span className="text-amber-400 font-bold">{dosConfig.realModeRegisters.SS}</span>
            </div>
            <div className="bg-slate-900 px-2 py-1 rounded border border-slate-800 flex justify-between">
              <span className="text-slate-500">ES:</span>
              <span className="text-amber-400 font-bold">{dosConfig.realModeRegisters.ES}</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
          <h4 className="text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">Active CONFIG.SYS Directives</h4>
          <div className="space-y-1 font-mono text-xs text-slate-300">
            {dosConfig.configSysDirectives.map((dir, i) => (
              <div key={i} className="flex items-center space-x-1.5">
                <CheckSquare className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{dir}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default APMMSDOSView;
