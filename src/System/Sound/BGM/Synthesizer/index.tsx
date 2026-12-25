import React from 'react';
export * from './General';

export interface BGMSynthControllerProps {
  voicesActive?: number;
  maxVoices?: number;
  onTriggerArp?: () => void;
}

export const BGMSynthController: React.FC<BGMSynthControllerProps> = ({
  voicesActive = 0,
  maxVoices = 16,
  onTriggerArp
}) => {
  return (
    <div className="space-y-2">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        Background Music Polyphonic Synthesizer
      </div>
      {onTriggerArp && (
        <button
          onClick={onTriggerArp}
          className="px-3 py-1 bg-pink-800 hover:bg-pink-700 text-white text-xs font-bold rounded transition-colors"
        >
          Preview Polyphonic Ambient Chord ({voicesActive}/{maxVoices})
        </button>
      )}
    </div>
  );
};
