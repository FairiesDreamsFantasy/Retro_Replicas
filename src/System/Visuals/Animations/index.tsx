import React from 'react';
export * from './General';
export * from './2-D';
export * from './3-D';
export * from './Polygons';
export * from './Pixelations';
export * from './Geometry';
export * from './Color_Palette';
import { AnimationsPipelineSummary } from './General';

export interface AnimationsPipelineViewProps {
  activePipelines?: string[];
}

const defaultPipelines = ['2-D Sprites', '3-D Perspective', 'Polygon Meshes', 'Pixelation', 'Vector Geometry', 'Dynamic Palettes'];

export const AnimationsPipelineView: React.FC<AnimationsPipelineViewProps> = ({
  activePipelines = defaultPipelines
}) => {
  return (
    <div className="space-y-2">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        Unified Animation & Shader Pipeline
      </div>
      <AnimationsPipelineSummary activePipelinedPipelines={activePipelines} />
    </div>
  );
};
