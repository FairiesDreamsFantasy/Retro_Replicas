import React from 'react';
export * from './General';
import { SurroundSoundStatus } from './General';

export interface SurroundSoundEngineProps {
  channels?: string;
  quadMode?: boolean;
  binauralHRTF?: boolean;
}

export const SurroundSoundEngineView: React.FC<SurroundSoundEngineProps> = ({
  channels = "7.1 / Spatial 3D",
  quadMode = true,
  binauralHRTF = true
}) => {
  return (
    <div className="space-y-2">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        3D Surround Sound & Binaural Spatial Panner
      </div>
      <SurroundSoundStatus
        channels={channels}
        quadMode={quadMode}
        binauralHRTF={binauralHRTF}
      />
    </div>
  );
};
