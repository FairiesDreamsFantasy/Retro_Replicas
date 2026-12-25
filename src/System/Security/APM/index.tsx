import React, { useState, useEffect } from 'react';
import { ShieldCheck, Layers, Server, Cpu, Gamepad, Terminal, Monitor, RefreshCw } from 'lucide-react';

import { APMGeneralView } from './General';
import { APMAnyHardwareView } from './Any_Hardware';
import { APMAnyMachineView } from './Any_Machine';
import { APMAnyProcessorView } from './Any_Processor';
import { APMGameConsolesView } from './Game_Consoles';
import { APMOpenSourceOSView } from './Open-Source_OS';
import { APMOSView } from './OS';

export type APMSubsystemTab = 
  | 'GENERAL'
  | 'ANY_HARDWARE'
  | 'ANY_MACHINE'
  | 'ANY_PROCESSOR'
  | 'GAME_CONSOLES'
  | 'OPEN_SOURCE_OS'
  | 'OS';

export interface APMMasterState {
  systemVerified: boolean;
  probeHash: string;
  activeSubsystem: APMSubsystemTab;
  lastTelemetryTimestamp: string;
}

export class AnythingPlatformModuleController {
  private static instance: AnythingPlatformModuleController;
  private state: APMMasterState;

  private constructor() {
    this.state = {
      systemVerified: true,
      probeHash: '0x8F9A3C7E1B2D4F5A6C8B0E',
      activeSubsystem: 'GENERAL',
      lastTelemetryTimestamp: new Date().toISOString()
    };
  }

  public static getInstance(): AnythingPlatformModuleController {
    if (!AnythingPlatformModuleController.instance) {
      AnythingPlatformModuleController.instance = new AnythingPlatformModuleController();
    }
    return AnythingPlatformModuleController.instance;
  }

  public getMasterState(): APMMasterState {
    return { ...this.state };
  }

  public setSubsystem(subsystem: APMSubsystemTab): void {
    this.state.activeSubsystem = subsystem;
    this.state.lastTelemetryTimestamp = new Date().toISOString();
  }

  public verifyIntegrity(): boolean {
    return this.state.systemVerified;
  }
}

export const APMMasterControllerView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<APMSubsystemTab>('GENERAL');
  const [controller] = useState(() => AnythingPlatformModuleController.getInstance());
  const [telemetryTime, setTelemetryTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    controller.setSubsystem(activeTab);
  }, [activeTab, controller]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTelemetryTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto p-4 space-y-5 font-sans bg-slate-950 text-slate-100 rounded-2xl border border-slate-800 shadow-2xl">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-3.5">
          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/30 text-emerald-400 shadow-inner">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-extrabold text-white tracking-tight">Anything Platform Module (APM)</h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                ACTIVE
              </span>
            </div>
            <p className="text-xs text-slate-400">Master Platform Orchestrator & Hardware Verification Engine for Retro Replicas</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 font-mono text-xs text-slate-400 bg-slate-900 px-3 py-2 rounded-lg border border-slate-800">
          <div>Telemetry: <span className="text-emerald-400 font-bold">{telemetryTime}</span></div>
          <span>•</span>
          <div>Hash: <span className="text-cyan-400 font-bold">0x8F9A3C7E</span></div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('GENERAL')}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'GENERAL'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'
              : 'bg-slate-900 text-slate-400 hover:bg-slate-850 hover:text-white border border-slate-800'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>General APM</span>
        </button>

        <button
          onClick={() => setActiveTab('ANY_HARDWARE')}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'ANY_HARDWARE'
              ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-500/20'
              : 'bg-slate-900 text-slate-400 hover:bg-slate-850 hover:text-white border border-slate-800'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Any_Hardware</span>
        </button>

        <button
          onClick={() => setActiveTab('ANY_MACHINE')}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'ANY_MACHINE'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
              : 'bg-slate-900 text-slate-400 hover:bg-slate-850 hover:text-white border border-slate-800'
          }`}
        >
          <Server className="w-4 h-4" />
          <span>Any_Machine</span>
        </button>

        <button
          onClick={() => setActiveTab('ANY_PROCESSOR')}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'ANY_PROCESSOR'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'
              : 'bg-slate-900 text-slate-400 hover:bg-slate-850 hover:text-white border border-slate-800'
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>Any_Processor</span>
        </button>

        <button
          onClick={() => setActiveTab('GAME_CONSOLES')}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'GAME_CONSOLES'
              ? 'bg-fuchsia-600 text-white shadow-lg shadow-fuchsia-500/20'
              : 'bg-slate-900 text-slate-400 hover:bg-slate-850 hover:text-white border border-slate-800'
          }`}
        >
          <Gamepad className="w-4 h-4" />
          <span>Game_Consoles</span>
        </button>

        <button
          onClick={() => setActiveTab('OPEN_SOURCE_OS')}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'OPEN_SOURCE_OS'
              ? 'bg-teal-600 text-white shadow-lg shadow-teal-500/20'
              : 'bg-slate-900 text-slate-400 hover:bg-slate-850 hover:text-white border border-slate-800'
          }`}
        >
          <Terminal className="w-4 h-4" />
          <span>Open-Source_OS</span>
        </button>

        <button
          onClick={() => setActiveTab('OS')}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'OS'
              ? 'bg-amber-600 text-white shadow-lg shadow-amber-500/20'
              : 'bg-slate-900 text-slate-400 hover:bg-slate-850 hover:text-white border border-slate-800'
          }`}
        >
          <Monitor className="w-4 h-4" />
          <span>OS (MS-DOS)</span>
        </button>
      </div>

      {/* Subsystem Panel Render */}
      <div className="transition-all duration-200">
        {activeTab === 'GENERAL' && <APMGeneralView />}
        {activeTab === 'ANY_HARDWARE' && <APMAnyHardwareView />}
        {activeTab === 'ANY_MACHINE' && <APMAnyMachineView />}
        {activeTab === 'ANY_PROCESSOR' && <APMAnyProcessorView />}
        {activeTab === 'GAME_CONSOLES' && <APMGameConsolesView />}
        {activeTab === 'OPEN_SOURCE_OS' && <APMOpenSourceOSView />}
        {activeTab === 'OS' && <APMOSView />}
      </div>
    </div>
  );
};

export default APMMasterControllerView;
