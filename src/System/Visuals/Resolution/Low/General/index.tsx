import React from 'react';

export interface LowResolutionProfileProps {
  width: number;
  height: number;
  pixelScale: number;
}

export const LowResolutionProfileView: React.FC<LowResolutionProfileProps> = ({
  width = 320,
  height = 240,
  pixelScale = 2
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg flex justify-between text-xs font-mono text-stone-400">
      <span>RES: <strong className="text-amber-400">{width}x{height} (Low / Retro)</strong></span>
      <span>SCALE: <strong className="text-white">{pixelScale}x</strong></span>
    </div>
  );
};
