import React from 'react';
import { POODLE_VISUALS_MANIFEST, PoodleVisualsInfo } from './General';
import { PoodleVisualAnimationsCard } from './Animations';

export * from './General';
export * from './Animations';

export const PoodleVisualsOverview: React.FC = () => {
  return (
    <div className="space-y-3 p-4 bg-stone-900/90 border border-white/10 rounded-xl text-xs font-mono text-stone-300">
      <div className="text-pink-400 font-bold text-sm">POODLE RIDE ADVENTURE VISUAL PIPELINE</div>
      <div className="grid grid-cols-2 gap-2 text-stone-400">
        <div>Resolution: <span className="text-white">{POODLE_VISUALS_MANIFEST.resolution}</span></div>
        <div>Renderer: <span className="text-white">{POODLE_VISUALS_MANIFEST.canvasPipeline}</span></div>
        <div>Color Profile: <span className="text-white">{POODLE_VISUALS_MANIFEST.colorProfile}</span></div>
        <div>Anti-Aliasing: <span className="text-emerald-400">Enabled</span></div>
      </div>
      <PoodleVisualAnimationsCard />
    </div>
  );
};
