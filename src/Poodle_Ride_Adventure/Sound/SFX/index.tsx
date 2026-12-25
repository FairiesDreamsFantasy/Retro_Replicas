import React from 'react';
export * from './General';

export interface SFXEngineProps {
  amplification: number;
  onPlayTestSFX?: () => void;
}

export const SFXEngineView: React.FC<SFXEngineProps> = ({ amplification, onPlayTestSFX }) => {
  return (
    <div className="space-y-2">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">SFX Spatial Processor</div>
      {onPlayTestSFX && (
        <button
          onClick={onPlayTestSFX}
          className="px-3 py-1 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-bold rounded-lg transition-colors"
        >
          Trigger Test SFX ({Math.round(amplification * 100)}%)
        </button>
      )}
    </div>
  );
};
