import React from 'react';

export interface TTSSettingsProps {
  engine: string;
  isTTSEnabled: boolean;
  onToggleTTS: () => void;
  onChangeEngine?: (engine: string) => void;
}

export const TTSSettingsPanel: React.FC<TTSSettingsProps> = ({
  engine,
  isTTSEnabled,
  onToggleTTS,
  onChangeEngine
}) => {
  return (
    <div className="bg-stone-900 border border-white/10 p-4 rounded-xl space-y-3 text-xs">
      <div className="flex justify-between items-center">
        <span className="font-bold uppercase tracking-wider text-stone-300">TTS Status</span>
        <button
          onClick={onToggleTTS}
          className={`px-3 py-1 rounded-full font-bold transition-all ${
            isTTSEnabled ? 'bg-emerald-600 text-white' : 'bg-stone-800 text-stone-400'
          }`}
        >
          {isTTSEnabled ? 'ENABLED' : 'DISABLED'}
        </button>
      </div>
      <div className="flex justify-between items-center text-stone-400">
        <span>Engine:</span>
        <span className="font-mono text-emerald-400">{engine}</span>
      </div>
    </div>
  );
};
