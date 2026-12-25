import React from 'react';

export interface Sound64BitInfoProps {
  precision: string;
  sampleFrequency: number;
  activeChannels: number;
}

export const Sound64BitStatus: React.FC<Sound64BitInfoProps> = ({
  precision,
  sampleFrequency,
  activeChannels
}) => {
  return (
    <div className="bg-stone-900 border border-emerald-500/30 p-3 rounded-lg flex justify-between text-xs font-mono">
      <span className="text-stone-300">PRECISION: <strong className="text-emerald-400">{precision}</strong></span>
      <span className="text-stone-300">SR: <strong className="text-white">{sampleFrequency} Hz</strong></span>
      <span className="text-stone-300">CH: <strong className="text-pink-400">{activeChannels} CH</strong></span>
    </div>
  );
};
