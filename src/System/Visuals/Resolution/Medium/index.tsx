import React from 'react';
export * from './General';
import { MediumResolutionProfileView } from './General';

export interface MedResViewProps {
  width?: number;
  height?: number;
  pixelScale?: number;
}

export const MediumResolutionEngineView: React.FC<MedResViewProps> = ({
  width = 640,
  height = 480,
  pixelScale = 1
}) => {
  return (
    <div className="space-y-1">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        Medium Resolution Rasterizer Mode
      </div>
      <MediumResolutionProfileView width={width} height={height} pixelScale={pixelScale} />
    </div>
  );
};
