import React from 'react';
export * from './General';
import { MasterVolumeSlider } from './General';

export interface MasterVolumeProps {
  volume?: number;
  isMuted?: boolean;
  onVolumeChange?: (vol: number) => void;
  onToggleMute?: () => void;
}

export const MasterVolumeControlView: React.FC<MasterVolumeProps> = ({
  volume = 1.0,
  isMuted = false,
  onVolumeChange,
  onToggleMute
}) => {
  return (
    <div className="space-y-2">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        Master Audio Output Gain Controller
      </div>
      {onVolumeChange && onToggleMute && (
        <MasterVolumeSlider
          volume={volume}
          isMuted={isMuted}
          onVolumeChange={onVolumeChange}
          onToggleMute={onToggleMute}
        />
      )}
    </div>
  );
};
