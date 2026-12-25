import React from 'react';

export interface GeometryGeneralProps {
  vertexCount: number;
  matrixTransforms: number;
}

export const GeometryGeneralDisplay: React.FC<GeometryGeneralProps> = ({
  vertexCount,
  matrixTransforms
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg flex justify-between text-xs font-mono text-stone-400">
      <span>VERTICES: <strong className="text-white">{vertexCount}</strong></span>
      <span>MATRICES: <strong className="text-emerald-400">{matrixTransforms} 4x4</strong></span>
    </div>
  );
};
