import React from 'react';

export type SubsystemCategoryKey = 
  | 'Landing_Page'
  | 'Sound'
  | 'Visuals'
  | 'Engine'
  | 'Keyboards_and_Controllers/Keyboard'
  | 'Accessibility'
  | 'AI'
  | 'Local_Storage'
  | 'Poodle_Ride_Adventure';

export interface SubsystemModuleInfo {
  id: string;
  name: string;
  category: SubsystemCategoryKey;
  version: string;
  status: 'active' | 'standby' | 'ready';
  description: string;
  entryPoint: string;
  capabilities: string[];
  metrics?: Record<string, string | number>;
}

export const CORE_SYSTEM_REGISTRY: Record<SubsystemCategoryKey, SubsystemModuleInfo[]> = {
  'Landing_Page': [
    {
      id: 'sys_landing_hero',
      name: 'Adventure Hub Launcher & Hero System',
      category: 'Landing_Page',
      version: 'v1.1.0',
      status: 'active',
      description: 'Central game selection terminal, adventure cards, and Rastafari integrity compliance banner.',
      entryPoint: 'System/Landing_Page',
      capabilities: ['Dynamic Game Selection', 'Babylon-Free Ethos', 'High-DPI Hero Canvas']
    }
  ],
  'Sound': [
    {
      id: 'sys_snd_dsp',
      name: '64-Bit Polyphonic DSP & Spatial Audio Engine',
      category: 'Sound',
      version: 'v2.4.0',
      status: 'active',
      description: 'Low-latency Web Audio matrix with 3D HRTF listener positioning and stereo decorrelation.',
      entryPoint: 'System/Sound',
      capabilities: ['64-Bit Synthesizers', 'Master Volume Control', 'Surround Sound Matrix', 'TTS Voice Engine']
    },
    {
      id: 'sys_snd_reverb',
      name: 'Acoustic Space Reverb Matrix (19 Profiles + Wildcard)',
      category: 'Sound',
      version: 'v1.0.0',
      status: 'active',
      description: 'Physical acoustic space simulations from Anechoic to Grand Arena with dynamic wildcard morphing.',
      entryPoint: 'System/Sound/Reverb_Profiles',
      capabilities: ['RT60 Impulse Synthesis', 'Single-Pole HF Damping', 'Dynamic Wildcard Interpolation']
    }
  ],
  'Visuals': [
    {
      id: 'sys_vis_engine',
      name: 'Adaptive Perspective Projection Pipeline',
      category: 'Visuals',
      version: 'v2.0.0',
      status: 'active',
      description: 'Diurnal sky interpolation, lighting shaders, high-resolution canvas scaling, and 2.5D sprite projection.',
      entryPoint: 'System/Visuals',
      capabilities: ['Diurnal Time Cycle', 'Dynamic Sun/Moon Projection', 'Multi-Resolution Viewport']
    }
  ],
  'Engine': [
    {
      id: 'sys_eng_core',
      name: 'Zero-Spike Core Runtime & Matrix Synchronizer',
      category: 'Engine',
      version: 'v2.1.0',
      status: 'active',
      description: 'Fixed-timestep game loop, memory preservation, collision resolution, and state checkpointing.',
      entryPoint: 'System/Engine',
      capabilities: ['Zero-Spike Execution', 'Modular Manor Logic', 'Frame Budget Scheduler']
    }
  ],
  'Keyboards_and_Controllers/Keyboard': [
    {
      id: 'sys_input_kb',
      name: 'Low-Latency Keyboard & Controller Matrix',
      category: 'Keyboards_and_Controllers/Keyboard',
      version: 'v1.5.0',
      status: 'active',
      description: 'Real-time key event capture, debounced multi-key roll-over, and tactile feedback bridge.',
      entryPoint: 'System/Keyboards_and_Controllers/Keyboard',
      capabilities: ['N-Key Rollover', 'Navigation Hotkeys', 'Controller Emulation']
    }
  ],
  'Accessibility': [
    {
      id: 'sys_access_layer',
      name: 'Comprehensive Accessibility & Screen Reader Bus',
      category: 'Accessibility',
      version: 'v2.0.0',
      status: 'active',
      description: 'Automated ARIA live announcement dispatcher, high-contrast shaders, and spoken spatial telemetry.',
      entryPoint: 'System/Accessibility',
      capabilities: ['Live Screen Reader', 'High-Contrast Filter', 'Closed Captioning', 'TTS Announcement Bus']
    }
  ],
  'AI': [
    {
      id: 'sys_ai_gemini',
      name: 'External AI & Gemini Speech Synthesis Matrix',
      category: 'AI',
      version: 'v2.5.0',
      status: 'active',
      description: 'Dynamic user API key management, real-time telemetry meter, and Gemini AI cloud speech.',
      entryPoint: 'System/AI',
      capabilities: ['User Key Input', 'Diagnostics Meter', 'Gemini TTS Engine', 'Latency Benchmark']
    }
  ],
  'Local_Storage': [
    {
      id: 'sys_storage_indexeddb',
      name: 'System IndexedDB Persistence Store',
      category: 'Local_Storage',
      version: 'v1.0.0',
      status: 'active',
      description: 'High-reliability client-side database for game states, user keys, and settings.',
      entryPoint: 'System/Local_Storage',
      capabilities: ['IndexedDB Driver', 'Settings Store', 'Save States', 'Zero-Spike IO']
    }
  ],
  'Poodle_Ride_Adventure': [
    {
      id: 'sys_poodle_ride_module',
      name: 'Poodle Ride Adventure Full Replica Subsystem',
      category: 'Poodle_Ride_Adventure',
      version: 'v1.0.0',
      status: 'active',
      description: 'Foyer and Garden 3D perspective renderer, goat & opossum interactions, spatial audio.',
      entryPoint: 'System/Registry/Poodle_Ride_Adventure',
      capabilities: ['Perspective Canvas', 'Spatial Audio Cues', 'Touch Multiple Choice', 'Diurnal Cycle']
    }
  ]
};

export function getAllRegisteredModules(): SubsystemModuleInfo[] {
  return Object.values(CORE_SYSTEM_REGISTRY).flat();
}

export function getModulesByCategory(category: SubsystemCategoryKey): SubsystemModuleInfo[] {
  return CORE_SYSTEM_REGISTRY[category] || [];
}

export const SubsystemModuleCard: React.FC<{
  module: SubsystemModuleInfo;
  onInspect?: (module: SubsystemModuleInfo) => void;
}> = ({ module, onInspect }) => {
  return (
    <div
      onClick={() => onInspect?.(module)}
      className="p-3 bg-stone-900/70 border border-white/5 rounded-xl hover:border-emerald-500/40 transition-all cursor-pointer space-y-2"
    >
      <div className="flex justify-between items-start">
        <div>
          <div className="text-white font-bold text-xs">{module.name}</div>
          <div className="text-[10px] text-emerald-400 font-mono">{module.entryPoint}</div>
        </div>
        <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono font-bold">
          {module.version}
        </span>
      </div>
      <p className="text-[11px] text-stone-400 line-clamp-2">{module.description}</p>
      <div className="flex flex-wrap gap-1 pt-1">
        {module.capabilities.map((cap, i) => (
          <span key={i} className="text-[9px] px-1.5 py-0.5 rounded bg-stone-800 text-stone-300">
            {cap}
          </span>
        ))}
      </div>
    </div>
  );
};
