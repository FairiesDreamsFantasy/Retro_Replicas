import React from 'react';
export * from './General';
import { SoundEngineStatusDisplay } from './General';

export interface SoundEngineCoreProps {
  status?: string;
  bufferLatencyMs?: number;
  activeNodes?: number;
}

export const SoundEngineCoreView: React.FC<SoundEngineCoreProps> = ({
  status = 'ONLINE',
  bufferLatencyMs = 2.1,
  activeNodes = 12
}) => {
  return (
    <div className="space-y-2">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        64-Bit Precision Audio Engine Core
      </div>
      <SoundEngineStatusDisplay
        status={status}
        bufferLatencyMs={bufferLatencyMs}
        activeNodes={activeNodes}
      />
    </div>
  );
};
