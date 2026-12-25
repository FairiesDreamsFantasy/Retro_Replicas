import React from 'react';

export interface SFXSynthInfoProps {
  activeSFXCount: number;
  cpuOptimizationLevel: string;
}

export const SFXSynthStatus: React.FC<SFXSynthInfoProps> = ({
  activeSFXCount,
  cpuOptimizationLevel
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg flex justify-between text-xs text-stone-400">
      <span>Active Poly SFX: <strong className="text-emerald-400">{activeSFXCount}</strong></span>
      <span>Spike Protection: <strong className="text-pink-400">{cpuOptimizationLevel}</strong></span>
    </div>
  );
};
