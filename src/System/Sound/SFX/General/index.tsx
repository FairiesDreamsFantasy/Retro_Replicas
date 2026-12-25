import React from 'react';

export interface SFXStatusProps {
  volume: number;
  amplification: number;
  isMuted: boolean;
}

export const SFXStatusDisplay: React.FC<SFXStatusProps> = ({ volume, amplification, isMuted }) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg flex justify-between text-xs text-stone-400">
      <span>SFX Volume: <strong className="text-white">{isMuted ? '0%' : `${Math.round(volume * 100)}%`}</strong></span>
      <span>Amplification: <strong className="text-pink-400">{`${Math.round(amplification * 100)}%`}</strong></span>
    </div>
  );
};
