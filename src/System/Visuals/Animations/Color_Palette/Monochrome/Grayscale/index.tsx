import React from 'react';
export * from './General';
import { MonochromeGeneralDisplay } from './General';

export interface MonochromeViewProps {
  levels?: number;
  gamma?: number;
}

export const MonochromeControllerView: React.FC<MonochromeViewProps> = ({
  levels = 256,
  gamma = 2.2
}) => {
  return (
    <div className="space-y-1">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        Monochrome & Grayscale Luminance Pipeline
      </div>
      <MonochromeGeneralDisplay levels={levels} gamma={gamma} />
    </div>
  );
};
