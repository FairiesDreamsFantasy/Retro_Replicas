import React from 'react';

export interface HDAudioStatusProps {
  sampleRate: number;
  bufferSize: number;
  hdModeActive: boolean;
}

export const HDAudioStatusDisplay: React.FC<HDAudioStatusProps> = ({
  sampleRate,
  bufferSize,
  hdModeActive
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg flex justify-between text-xs text-stone-400">
      <span>Sample Rate: <strong className="text-white">{sampleRate} Hz</strong></span>
      <span>HD Processing: <strong className={hdModeActive ? "text-emerald-400" : "text-stone-500"}>
        {hdModeActive ? "ENABLED (Zero-Spike HD)" : "STANDBY"}
      </strong></span>
    </div>
  );
};
