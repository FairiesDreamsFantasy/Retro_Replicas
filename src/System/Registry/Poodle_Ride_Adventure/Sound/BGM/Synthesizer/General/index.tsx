import React from 'react';

export interface BGMSynthInfoProps {
  voicesActive: number;
  maxVoices: number;
  polyphonyMode: string;
}

export const BGMSynthStatus: React.FC<BGMSynthInfoProps> = ({
  voicesActive,
  maxVoices,
  polyphonyMode
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg flex justify-between text-xs text-stone-400">
      <span>BGM Polyphony: <strong className="text-pink-400">{voicesActive}/{maxVoices} Voices</strong></span>
      <span>Engine Mode: <strong className="text-emerald-400">{polyphonyMode}</strong></span>
    </div>
  );
};
