import React from 'react';
export * from './General';

export interface BGMControllerProps {
  currentTrack?: string;
  isPlaying: boolean;
  onTogglePlay?: () => void;
}

export const BGMController: React.FC<BGMControllerProps> = ({
  currentTrack = 'Foyer Ambient Stream',
  isPlaying,
  onTogglePlay
}) => {
  return (
    <div className="flex items-center justify-between bg-stone-950 p-3 rounded-lg border border-white/5 text-xs">
      <span className="text-stone-300 font-semibold">{currentTrack}</span>
      {onTogglePlay && (
        <button
          onClick={onTogglePlay}
          className="px-3 py-1 bg-pink-700 hover:bg-pink-600 text-white font-bold rounded transition-colors"
        >
          {isPlaying ? 'PAUSE BGM' : 'PLAY BGM'}
        </button>
      )}
    </div>
  );
};
