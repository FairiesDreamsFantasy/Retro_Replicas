import React from 'react';
export * from './General';
import { Anim3DGeneralDisplay } from './General';

export interface Anim3DViewProps {
  perspectiveFocalLength?: number;
  depthSorting?: boolean;
}

export const Anim3DControllerView: React.FC<Anim3DViewProps> = ({
  perspectiveFocalLength = 500,
  depthSorting = true
}) => {
  return (
    <div className="space-y-1">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        3-Dimensional Perspective Rasterizer Pipeline
      </div>
      <Anim3DGeneralDisplay perspectiveFocalLength={perspectiveFocalLength} depthSorting={depthSorting} />
    </div>
  );
};
