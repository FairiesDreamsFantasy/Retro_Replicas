import React from 'react';
export * from './General';
export * from './Dot_Matrix';
import { PixelationGeneralDisplay } from './General';

export interface PixelationViewProps {
  pixelGridSize?: number;
  ditheringAlgorithm?: string;
}

export const PixelationControllerView: React.FC<PixelationViewProps> = ({
  pixelGridSize = 8,
  ditheringAlgorithm = 'Floyd-Steinberg'
}) => {
  return (
    <div className="space-y-1">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        Pixelation & Retro CRT/Matrix Pipeline
      </div>
      <PixelationGeneralDisplay pixelGridSize={pixelGridSize} ditheringAlgorithm={ditheringAlgorithm} />
    </div>
  );
};
