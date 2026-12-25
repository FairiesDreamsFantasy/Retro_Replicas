import React from 'react';
export * from './General';
import { LowResolutionProfileView } from './General';

export interface LowResViewProps {
  width?: number;
  height?: number;
  pixelScale?: number;
}

export const LowResolutionEngineView: React.FC<LowResViewProps> = ({
  width = 320,
  height = 240,
  pixelScale = 2
}) => {
  return (
    <div className="space-y-1">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        Low Resolution Rasterizer Mode
      </div>
      <LowResolutionProfileView width={width} height={height} pixelScale={pixelScale} />
    </div>
  );
};
