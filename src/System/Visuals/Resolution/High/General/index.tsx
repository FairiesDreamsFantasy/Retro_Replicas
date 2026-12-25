import React from 'react';

export interface HighResolutionProfileProps {
  width: number;
  height: number;
  pixelScale: number;
}

export const HighResolutionProfileView: React.FC<HighResolutionProfileProps> = ({
  width = 1280,
  height = 960,
  pixelScale = 0.5
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg flex justify-between text-xs font-mono text-stone-400">
      <span>RES: <strong className="text-emerald-400">{width}x{height} (High / HD Retina)</strong></span>
      <span>SCALE: <strong className="text-white">HD Supersampling</strong></span>
    </div>
  );
};
