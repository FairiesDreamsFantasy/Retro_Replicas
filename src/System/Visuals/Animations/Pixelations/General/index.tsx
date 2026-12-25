import React from 'react';

export interface PixelationGeneralProps {
  pixelGridSize: number;
  ditheringAlgorithm: string;
}

export const PixelationGeneralDisplay: React.FC<PixelationGeneralProps> = ({
  pixelGridSize,
  ditheringAlgorithm
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg flex justify-between text-xs font-mono text-stone-400">
      <span>GRID: <strong className="text-white">{pixelGridSize}x{pixelGridSize}</strong></span>
      <span>DITHER: <strong className="text-pink-400">{ditheringAlgorithm}</strong></span>
    </div>
  );
};
