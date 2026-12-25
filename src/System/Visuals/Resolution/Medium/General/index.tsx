import React from 'react';

export interface MediumResolutionProfileProps {
  width: number;
  height: number;
  pixelScale: number;
}

export const MediumResolutionProfileView: React.FC<MediumResolutionProfileProps> = ({
  width = 640,
  height = 480,
  pixelScale = 1
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg flex justify-between text-xs font-mono text-stone-400">
      <span>RES: <strong className="text-pink-400">{width}x{height} (Medium / Standard)</strong></span>
      <span>SCALE: <strong className="text-white">{pixelScale}x Native</strong></span>
    </div>
  );
};
