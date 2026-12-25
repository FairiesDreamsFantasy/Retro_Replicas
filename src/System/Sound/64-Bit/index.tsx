import React from 'react';
export * from './General';
import { Sound64BitStatus } from './General';

export interface Sound64BitEngineProps {
  precision?: string;
  sampleFrequency?: number;
  activeChannels?: number;
}

export const Sound64BitEngineView: React.FC<Sound64BitEngineProps> = ({
  precision = "64-Bit Floating Point DSP",
  sampleFrequency = 48000,
  activeChannels = 64
}) => {
  return (
    <div className="space-y-2">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        64-Bit Ultra-High Precision Digital Signal Processor
      </div>
      <Sound64BitStatus
        precision={precision}
        sampleFrequency={sampleFrequency}
        activeChannels={activeChannels}
      />
    </div>
  );
};

export const Sound64BitMasterView = Sound64BitEngineView;
