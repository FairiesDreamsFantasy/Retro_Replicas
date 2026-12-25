import React from 'react';

export interface PolygonGeneralProps {
  polygonCount: number;
  wireframeMode: boolean;
}

export const PolygonGeneralDisplay: React.FC<PolygonGeneralProps> = ({
  polygonCount,
  wireframeMode
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg flex justify-between text-xs font-mono text-stone-400">
      <span>POLYGONS: <strong className="text-pink-400">{polygonCount} TRIS</strong></span>
      <span>WIREFRAME: <strong className={wireframeMode ? "text-emerald-400" : "text-stone-500"}>{wireframeMode ? "ENABLED" : "FLAT SHADED"}</strong></span>
    </div>
  );
};
