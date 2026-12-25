import React from 'react';
export * from './General';
import { SystemEngineStatsDisplay } from './General';

export interface SystemEngineViewProps {
  fps?: number;
  cpuLoadPercent?: number;
  memoryUsageMB?: number;
  vramUsageMB?: number;
  tickRate?: number;
}

export const SystemEngineView: React.FC<SystemEngineViewProps> = ({
  fps = 60,
  cpuLoadPercent = 3,
  memoryUsageMB = 48,
  vramUsageMB = 16,
  tickRate = 60
}) => {
  return (
    <div className="space-y-2">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        System Engine Executive Processor
      </div>
      <SystemEngineStatsDisplay
        fps={fps}
        cpuLoadPercent={cpuLoadPercent}
        memoryUsageMB={memoryUsageMB}
        vramUsageMB={vramUsageMB}
        tickRate={tickRate}
      />
    </div>
  );
};
