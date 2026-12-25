import React from 'react';
import { Volume2, VolumeX, Rabbit as DogIcon } from 'lucide-react';
import { POODLE_PLAY_AREA_HEADER_INFO } from './General';

export * from './General';

export interface PoodlePlayAreaHeaderProps {
  isMuted?: boolean;
  onToggleMute?: () => void;
  title?: string;
  subtitle?: string;
}

export const PoodlePlayAreaHeader: React.FC<PoodlePlayAreaHeaderProps> = ({
  isMuted = false,
  onToggleMute,
  title = "Poodle Ride Adventure",
  subtitle = "Historic Replica"
}) => {
  return (
    <header className="flex justify-between items-center border-b border-white/10 pb-6">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center border-2 border-white">
          <DogIcon className="text-white w-8 h-8" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-pink-500">{title}</h1>
          <p className="text-stone-500 text-sm italic">{subtitle}</p>
        </div>
      </div>
      {onToggleMute && (
        <button 
          onClick={onToggleMute}
          className="p-3 rounded-full bg-stone-800 hover:bg-stone-700 transition-colors text-white"
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX /> : <Volume2 />}
        </button>
      )}
    </header>
  );
};
