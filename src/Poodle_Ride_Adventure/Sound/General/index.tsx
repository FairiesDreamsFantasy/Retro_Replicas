import React from 'react';

export interface SoundGeneralProps {
  sampleRate?: number;
  channels?: number;
  precision?: string;
}

export const SoundGeneralOverview: React.FC<SoundGeneralProps> = ({
  sampleRate = 48000,
  channels = 8,
  precision = '64-Bit IEEE-754 Floating Precision'
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg flex justify-between text-xs font-mono text-stone-400">
      <span>SAMPLING: <strong className="text-white">{sampleRate} Hz</strong></span>
      <span>CHANNELS: <strong className="text-emerald-400">{channels} Channels</strong></span>
      <span>PRECISION: <strong className="text-pink-400">{precision}</strong></span>
    </div>
  );
};
