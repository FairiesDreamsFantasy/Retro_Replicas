import React from 'react';
export * from './General';
import { HighResolutionProfileView } from './General';

export interface HighResViewProps {
  width?: number;
  height?: number;
  pixelScale?: number;
}

export const HighResolutionEngineView: React.FC<HighResViewProps> = ({
  width = 1280,
  height = 960,
  pixelScale = 0.5
}) => {
  return (
    <div className="space-y-1">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        High Resolution Supersampler Mode
      </div>
      <HighResolutionProfileView width={width} height={height} pixelScale={pixelScale} />
    </div>
  );
};
