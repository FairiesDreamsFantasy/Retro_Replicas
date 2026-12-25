import React from 'react';
export * from './General';
import { StereoFieldDisplay } from './General';

export interface StereoEngineProps {
  pan?: number;
  separation?: number;
}

export const StereoProcessorView: React.FC<StereoEngineProps> = ({
  pan = 0,
  separation = 1.0
}) => {
  return (
    <div className="space-y-2">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        Stereo Spatial Panning Matrix
      </div>
      <StereoFieldDisplay pan={pan} separation={separation} />
    </div>
  );
};
