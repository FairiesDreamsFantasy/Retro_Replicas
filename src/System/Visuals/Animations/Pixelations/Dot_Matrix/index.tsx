import React from 'react';
export * from './General';
import { DotMatrixGeneralDisplay } from './General';

export interface DotMatrixViewProps {
  dotPitch?: number;
  glowIntensity?: number;
}

export const DotMatrixControllerView: React.FC<DotMatrixViewProps> = ({
  dotPitch = 4,
  glowIntensity = 0.65
}) => {
  return (
    <div className="space-y-1">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        Dot Matrix LED & VFD Visualizer Shader
      </div>
      <DotMatrixGeneralDisplay dotPitch={dotPitch} glowIntensity={glowIntensity} />
    </div>
  );
};
