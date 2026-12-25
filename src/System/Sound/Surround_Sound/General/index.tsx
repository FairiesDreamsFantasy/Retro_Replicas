import React from 'react';

export interface SurroundSoundStatusProps {
  channels: string;
  quadMode: boolean;
  binauralHRTF: boolean;
}

export const SurroundSoundStatus: React.FC<SurroundSoundStatusProps> = ({
  channels,
  quadMode,
  binauralHRTF
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg flex justify-between text-xs font-mono text-stone-400">
      <span>CH: <strong className="text-white">{channels}</strong></span>
      <span>QUAD: <strong className={quadMode ? "text-emerald-400" : "text-stone-500"}>{quadMode ? "ACTIVE" : "OFF"}</strong></span>
      <span>HRTF: <strong className={binauralHRTF ? "text-pink-400" : "text-stone-500"}>{binauralHRTF ? "3D BINAURAL" : "OFF"}</strong></span>
    </div>
  );
};
