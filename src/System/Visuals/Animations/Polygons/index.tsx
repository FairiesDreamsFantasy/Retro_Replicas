import React from 'react';
export * from './General';
import { PolygonGeneralDisplay } from './General';

export interface PolygonViewProps {
  polygonCount?: number;
  wireframeMode?: boolean;
}

export const PolygonControllerView: React.FC<PolygonViewProps> = ({
  polygonCount = 128,
  wireframeMode = false
}) => {
  return (
    <div className="space-y-1">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        Polygon Rasterizer & Tessellation Engine
      </div>
      <PolygonGeneralDisplay polygonCount={polygonCount} wireframeMode={wireframeMode} />
    </div>
  );
};
