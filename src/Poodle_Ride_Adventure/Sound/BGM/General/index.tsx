import React from 'react';

export interface BGMInfoProps {
  trackName: string;
  isPlaying: boolean;
  bitMode: string;
}

export const BGMTrackInfo: React.FC<BGMInfoProps> = ({ trackName, isPlaying, bitMode }) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-4 rounded-xl space-y-1 text-xs">
      <div className="text-stone-400 font-medium">Current Track: <span className="text-white font-bold">{trackName}</span></div>
      <div className="text-[10px] text-stone-500 uppercase tracking-widest font-mono">Status: {isPlaying ? 'PLAYING' : 'STOPPED'} | {bitMode}</div>
    </div>
  );
};
