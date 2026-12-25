import React from 'react';

export interface SoundEngineStatusProps {
  status: string;
  bufferLatencyMs: number;
  activeNodes: number;
}

export const SoundEngineStatusDisplay: React.FC<SoundEngineStatusProps> = ({
  status,
  bufferLatencyMs,
  activeNodes
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg flex justify-between text-xs font-mono text-stone-400">
      <span>STATUS: <strong className="text-emerald-400 uppercase">{status}</strong></span>
      <span>LATENCY: <strong className="text-white">{bufferLatencyMs.toFixed(1)}ms</strong></span>
      <span>NODES: <strong className="text-pink-400">{activeNodes}</strong></span>
    </div>
  );
};
