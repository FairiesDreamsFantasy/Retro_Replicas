import React from 'react';
import { POODLE_VISUAL_ANIMATION_PROFILES, PoodleVisualAnimationsInfo } from './General';

export * from './General';

export const PoodleVisualAnimationsCard: React.FC = () => {
  return (
    <div className="p-3 bg-stone-900/80 border border-white/10 rounded-lg text-xs font-mono text-stone-300">
      <div className="text-pink-400 font-bold mb-1">POODLE VISUAL ANIMATIONS MATRIX</div>
      <div>Diurnal Cycle: {POODLE_VISUAL_ANIMATION_PROFILES.diurnalTransitions}</div>
      <div>Tail Frequency: {POODLE_VISUAL_ANIMATION_PROFILES.tailWagFrequencyHz} Hz</div>
      <div>Perspective Depth Normalization: {POODLE_VISUAL_ANIMATION_PROFILES.depthPerspective}</div>
    </div>
  );
};
