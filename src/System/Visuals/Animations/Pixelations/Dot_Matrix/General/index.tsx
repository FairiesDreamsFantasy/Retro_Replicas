import React from 'react';

export interface DotMatrixGeneralProps {
  dotPitch: number;
  glowIntensity: number;
}

export const DotMatrixGeneralDisplay: React.FC<DotMatrixGeneralProps> = ({
  dotPitch,
  glowIntensity
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg flex justify-between text-xs font-mono text-stone-400">
      <span>DOT PITCH: <strong className="text-white">{dotPitch}px</strong></span>
      <span>GLOW INTENSITY: <strong className="text-pink-400">{(glowIntensity * 100).toFixed(0)}%</strong></span>
    </div>
  );
};
