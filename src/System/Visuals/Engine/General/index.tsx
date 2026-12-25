import React from 'react';

export interface VisualEngineMetricsProps {
  renderScale: number;
  drawCallCount: number;
  antiAliasing: boolean;
  colorSpace: string;
}

export const VisualEngineMetricsDisplay: React.FC<VisualEngineMetricsProps> = ({
  renderScale,
  drawCallCount,
  antiAliasing,
  colorSpace
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-xl flex justify-between text-xs font-mono text-stone-400">
      <span>SCALE: <strong className="text-pink-400">{renderScale}x</strong></span>
      <span>CALLS: <strong className="text-white">{drawCallCount}</strong></span>
      <span>AA: <strong className={antiAliasing ? "text-emerald-400" : "text-stone-500"}>{antiAliasing ? "ON" : "OFF"}</strong></span>
      <span>COLOR: <strong className="text-emerald-400">{colorSpace}</strong></span>
    </div>
  );
};
