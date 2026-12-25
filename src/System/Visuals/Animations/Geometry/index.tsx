import React from 'react';
export * from './General';
import { GeometryGeneralDisplay } from './General';

export interface GeometryViewProps {
  vertexCount?: number;
  matrixTransforms?: number;
}

export const GeometryControllerView: React.FC<GeometryViewProps> = ({
  vertexCount = 512,
  matrixTransforms = 16
}) => {
  return (
    <div className="space-y-1">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        Vector Geometry & Transform Matrix Engine
      </div>
      <GeometryGeneralDisplay vertexCount={vertexCount} matrixTransforms={matrixTransforms} />
    </div>
  );
};
