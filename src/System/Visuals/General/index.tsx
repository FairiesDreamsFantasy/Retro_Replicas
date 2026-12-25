import React from 'react';

export interface VisualSettingsProps {
  lightingMode: string;
  bitMode: string;
  hardwareProfile: string;
}

export const VisualSettingsDisplay: React.FC<VisualSettingsProps> = ({
  lightingMode,
  bitMode,
  hardwareProfile
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-4 rounded-xl space-y-2 text-xs">
      <div className="flex justify-between">
        <span className="text-stone-400">Lighting Mode:</span>
        <span className="text-pink-400 font-bold uppercase">{lightingMode}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-stone-400">Bit Precision:</span>
        <span className="text-emerald-400 font-mono">{bitMode}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-stone-400">Profile:</span>
        <span className="text-stone-200">{hardwareProfile}</span>
      </div>
    </div>
  );
};
