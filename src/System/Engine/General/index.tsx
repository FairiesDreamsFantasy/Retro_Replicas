import React from 'react';

export interface SystemEngineStatsProps {
  fps: number;
  cpuLoadPercent: number;
  memoryUsageMB: number;
  vramUsageMB: number;
  tickRate: number;
}

export const SystemEngineStatsDisplay: React.FC<SystemEngineStatsProps> = ({
  fps,
  cpuLoadPercent,
  memoryUsageMB,
  vramUsageMB,
  tickRate
}) => {
  return (
    <div className="bg-stone-900 border border-white/10 p-3 rounded-xl space-y-2 text-xs font-mono">
      <div className="flex justify-between text-stone-300">
        <span>FPS: <strong className="text-emerald-400">{fps}</strong></span>
        <span>TICK RATE: <strong className="text-white">{tickRate} Hz</strong></span>
        <span>CPU: <strong className="text-pink-400">{cpuLoadPercent}%</strong></span>
      </div>
      <div className="flex justify-between text-stone-400 text-[11px] pt-1 border-t border-white/5">
        <span>RAM: {memoryUsageMB} MB</span>
        <span>VRAM: {vramUsageMB} MB</span>
        <span className="text-emerald-400">Zero-Spike Active</span>
      </div>
    </div>
  );
};
