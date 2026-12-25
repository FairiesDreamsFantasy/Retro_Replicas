import React, { useState } from 'react';
import { Gamepad, Monitor, Disc, Volume2, ShieldCheck, Cpu } from 'lucide-react';

export interface ConsoleProfile {
  id: string;
  name: string;
  generation: string;
  cpuSpec: string;
  audioSpec: string;
  videoSpec: string;
  resolution: string;
  inputMapping: {
    dpad: boolean;
    analogSticks: number;
    actionButtons: number;
    shoulderButtons: number;
    latencyMs: number;
  };
}

export const CONSOLE_PROFILES: ConsoleProfile[] = [
  {
    id: 'CON-SNES-16',
    name: 'Super Nintendo Entertainment System (SNES)',
    generation: '16-Bit Generation',
    cpuSpec: 'Ricoh 5A22 (65C816 core) @ 3.58 MHz',
    audioSpec: 'Sony SPC700 8-channel ADPCM Audio Engine',
    videoSpec: 'S-PPU 256x224 to 512x448 (Mode 7 affine transform)',
    resolution: '256x224 (NTSC)',
    inputMapping: {
      dpad: true,
      analogSticks: 0,
      actionButtons: 4, // A, B, X, Y
      shoulderButtons: 2, // L, R
      latencyMs: 1.2
    }
  },
  {
    id: 'CON-GEN-16',
    name: 'Sega Genesis / Mega Drive',
    generation: '16-Bit Generation',
    cpuSpec: 'Motorola 68000 @ 7.67 MHz + Zilog Z80 @ 3.58 MHz',
    audioSpec: 'Yamaha YM2612 FM Synthesizer (6 ch) + Texas Instruments SN76489 PSG',
    videoSpec: 'VDP 320x224 (64 colors from palette of 512)',
    resolution: '320x224 (NTSC)',
    inputMapping: {
      dpad: true,
      analogSticks: 0,
      actionButtons: 6, // A, B, C, X, Y, Z
      shoulderButtons: 0,
      latencyMs: 1.0
    }
  },
  {
    id: 'CON-PS1-32',
    name: 'Sony PlayStation (PS1)',
    generation: '32-Bit 3D Generation',
    cpuSpec: 'MIPS R3000A 32-bit RISC @ 33.8688 MHz',
    audioSpec: 'SPU 24-channel ADPCM Sound Engine with Reverb',
    videoSpec: 'GTE Geometry Transfer Engine (360k polys/sec)',
    resolution: '640x480 (Interlaced)',
    inputMapping: {
      dpad: true,
      analogSticks: 2, // DualShock
      actionButtons: 4, // Cross, Circle, Square, Triangle
      shoulderButtons: 4, // L1, L2, R1, R2
      latencyMs: 2.1
    }
  },
  {
    id: 'CON-N64-64',
    name: 'Nintendo 64 (N64)',
    generation: '64-Bit 3D Generation',
    cpuSpec: 'NEC VR4300 64-bit MIPS RISC @ 93.75 MHz',
    audioSpec: 'RCP Reality Signal Processor (Audio/Graphics Software Microcode)',
    videoSpec: 'RDP Reality Display Processor (Z-buffering, Anti-aliasing, Trilinear filtering)',
    resolution: '320x240 / 640x480',
    inputMapping: {
      dpad: true,
      analogSticks: 1, // Trident Controller
      actionButtons: 6, // A, B, C-Buttons (4)
      shoulderButtons: 3, // L, R, Z-Trigger
      latencyMs: 1.8
    }
  }
];

export const APMGameConsolesView: React.FC = () => {
  const [selectedConsole, setSelectedConsole] = useState<ConsoleProfile>(CONSOLE_PROFILES[0]);

  return (
    <div className="bg-slate-900 border border-fuchsia-500/30 rounded-xl p-5 text-slate-100 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-fuchsia-500/10 rounded-lg border border-fuchsia-500/30 text-fuchsia-400">
            <Gamepad className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">Retro Console Matrix & Mapping</h3>
            <p className="text-xs text-slate-400">APM Subsystem: Game_Consoles • Platform & Controller Profiles</p>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40">
          {CONSOLE_PROFILES.length} PROFILES LOADED
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {CONSOLE_PROFILES.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedConsole(c)}
            className={`p-2.5 rounded-lg border text-left transition-all font-mono text-xs ${
              selectedConsole.id === c.id
                ? 'bg-fuchsia-950/80 border-fuchsia-500 text-white shadow-lg shadow-fuchsia-500/10'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            <div className="font-bold truncate">{c.name.split('(')[0]}</div>
            <div className="text-[10px] opacity-75">{c.generation}</div>
          </button>
        ))}
      </div>

      <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <h4 className="text-sm font-bold text-fuchsia-300">{selectedConsole.name}</h4>
          <span className="text-xs font-mono text-slate-400">ID: {selectedConsole.id}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-slate-900 p-3 rounded border border-slate-800">
            <div className="text-xs text-slate-400 flex items-center space-x-1 mb-1">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span>CPU Core</span>
            </div>
            <div className="text-xs font-mono text-slate-200">{selectedConsole.cpuSpec}</div>
          </div>

          <div className="bg-slate-900 p-3 rounded border border-slate-800">
            <div className="text-xs text-slate-400 flex items-center space-x-1 mb-1">
              <Volume2 className="w-3.5 h-3.5 text-purple-400" />
              <span>Sound Synthesizer</span>
            </div>
            <div className="text-xs font-mono text-slate-200">{selectedConsole.audioSpec}</div>
          </div>

          <div className="bg-slate-900 p-3 rounded border border-slate-800">
            <div className="text-xs text-slate-400 flex items-center space-x-1 mb-1">
              <Monitor className="w-3.5 h-3.5 text-emerald-400" />
              <span>Display Processor</span>
            </div>
            <div className="text-xs font-mono text-slate-200">{selectedConsole.videoSpec}</div>
          </div>
        </div>

        <div className="bg-slate-900 p-3 rounded border border-slate-800">
          <h5 className="text-xs font-semibold text-slate-300 mb-2">Gamepad Controller Input Matrix</h5>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-xs font-mono">
            <div className="bg-slate-950 px-2.5 py-1.5 rounded border border-slate-800">
              <span className="text-slate-500">D-Pad: </span>
              <span className="text-emerald-400">{selectedConsole.inputMapping.dpad ? 'YES' : 'NO'}</span>
            </div>
            <div className="bg-slate-950 px-2.5 py-1.5 rounded border border-slate-800">
              <span className="text-slate-500">Analogs: </span>
              <span className="text-cyan-400">{selectedConsole.inputMapping.analogSticks}</span>
            </div>
            <div className="bg-slate-950 px-2.5 py-1.5 rounded border border-slate-800">
              <span className="text-slate-500">Face Buttons: </span>
              <span className="text-amber-400">{selectedConsole.inputMapping.actionButtons}</span>
            </div>
            <div className="bg-slate-950 px-2.5 py-1.5 rounded border border-slate-800">
              <span className="text-slate-500">Shoulders: </span>
              <span className="text-purple-400">{selectedConsole.inputMapping.shoulderButtons}</span>
            </div>
            <div className="bg-slate-950 px-2.5 py-1.5 rounded border border-slate-800">
              <span className="text-slate-500">Latency: </span>
              <span className="text-emerald-400">{selectedConsole.inputMapping.latencyMs}ms</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default APMGameConsolesView;
