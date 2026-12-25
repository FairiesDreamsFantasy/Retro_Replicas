import React from 'react';

export interface StereoStatusProps {
  pan: number;
  separation: number;
}

export const StereoFieldDisplay: React.FC<StereoStatusProps> = ({ pan, separation }) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg flex justify-between text-xs text-stone-400 font-mono">
      <span>PAN: <strong className="text-pink-400">{pan > 0 ? `R+${Math.round(pan*100)}%` : pan < 0 ? `L${Math.round(pan*100)}%` : 'CENTER'}</strong></span>
      <span>FIELD: <strong className="text-emerald-400">{Math.round(separation * 100)}% WIDE</strong></span>
    </div>
  );
};
