import React from 'react';
export * from './General';
import { VisualEngineMetricsDisplay } from './General';

export interface VisualEngineViewProps {
  renderScale?: number;
  drawCallCount?: number;
  antiAliasing?: boolean;
  colorSpace?: string;
}

export const VisualEngineView: React.FC<VisualEngineViewProps> = ({
  renderScale = 1.0,
  drawCallCount = 42,
  antiAliasing = true,
  colorSpace = 'sRGB'
}) => {
  return (
    <div className="space-y-2">
      <div className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
        Visual Graphics Engine Controller
      </div>
      <VisualEngineMetricsDisplay
        renderScale={renderScale}
        drawCallCount={drawCallCount}
        antiAliasing={antiAliasing}
        colorSpace={colorSpace}
      />
    </div>
  );
};
