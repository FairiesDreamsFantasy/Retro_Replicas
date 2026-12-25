import React from 'react';

export interface MasterVolumeControlProps {
  volume: number;
  isMuted: boolean;
  onVolumeChange: (newVol: number) => void;
  onToggleMute: () => void;
}

export const MasterVolumeSlider: React.FC<MasterVolumeControlProps> = ({
  volume,
  isMuted,
  onVolumeChange,
  onToggleMute
}) => {
  return (
    <div className="flex items-center gap-3 bg-stone-900 border border-white/10 p-3 rounded-xl text-xs">
      <button
        onClick={onToggleMute}
        className={`px-3 py-1 rounded font-bold transition-all ${
          isMuted ? 'bg-red-900/80 text-red-200' : 'bg-pink-700 text-white'
        }`}
      >
        {isMuted ? 'MUTED' : 'MUTE'}
      </button>
      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={isMuted ? 0 : volume}
        onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
        className="w-32 accent-pink-500 cursor-pointer"
        aria-label="Master Volume"
      />
      <span className="font-mono text-stone-300 w-10 text-right">
        {isMuted ? '0%' : `${Math.round(volume * 100)}%`}
      </span>
    </div>
  );
};
