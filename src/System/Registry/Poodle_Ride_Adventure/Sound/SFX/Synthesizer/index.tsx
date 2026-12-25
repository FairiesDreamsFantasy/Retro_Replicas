import React from 'react';
export * from './General';

export interface SFXSynthControllerProps {
  activeSFXCount?: number;
  onPlaySynthesizedSFX?: () => void;
}

export const SFXSynthController: React.FC<SFXSynthControllerProps> = ({
  activeSFXCount = 0,
  onPlaySynthesizedSFX
}) => {
  return (
    <div className="space-y-2">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        Sound Effects Polyphonic Synthesizer
      </div>
      {onPlaySynthesizedSFX && (
        <button
          onClick={onPlaySynthesizedSFX}
          className="px-3 py-1 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-bold rounded transition-colors"
        >
          Synthesize Poly Effect (Active: {activeSFXCount})
        </button>
      )}
    </div>
  );
};
