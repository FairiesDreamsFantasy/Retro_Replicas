import React from 'react';
export * from './General';
import { Anim2DGeneralDisplay } from './General';

export interface Anim2DViewProps {
  spritesheetCount?: number;
  frameRate?: number;
}

export const Anim2DControllerView: React.FC<Anim2DViewProps> = ({
  spritesheetCount = 14,
  frameRate = 60
}) => {
  return (
    <div className="space-y-1">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        2-Dimensional Sprite Animation Pipeline
      </div>
      <Anim2DGeneralDisplay spritesheetCount={spritesheetCount} frameRate={frameRate} />
    </div>
  );
};
