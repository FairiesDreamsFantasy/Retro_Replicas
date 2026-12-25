import React from 'react';
export * from './General';
export * from './Low';
export * from './Medium';
export * from './High';
import { ResolutionMode, ResolutionModeSelector } from './General';

export interface ResolutionSystemProps {
  currentMode?: ResolutionMode;
  onSelectMode?: (mode: ResolutionMode) => void;
}

export const ResolutionSystemView: React.FC<ResolutionSystemProps> = ({
  currentMode = 'medium',
  onSelectMode
}) => {
  return (
    <div className="space-y-2">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        Multi-Resolution Display Matrix
      </div>
      <ResolutionModeSelector currentMode={currentMode} onSelectMode={onSelectMode} />
    </div>
  );
};
