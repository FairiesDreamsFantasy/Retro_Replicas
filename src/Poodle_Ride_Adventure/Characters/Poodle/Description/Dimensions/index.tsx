import React from 'react';
import { POODLE_DIMENSIONS, PoodleDimensionsInfo } from './General';

export * from './General';

export const PoodleDimensionsCard: React.FC = () => {
  return (
    <div className="p-3 bg-stone-900/80 border border-white/10 rounded-lg text-xs font-mono text-stone-300">
      <div className="text-pink-400 font-bold mb-1">POODLE DIMENSIONS SPECIFICATION</div>
      <div>Shoulder Height: {POODLE_DIMENSIONS.shoulderHeightFt} ft</div>
      <div>Leg Thickening Factor: +{POODLE_DIMENSIONS.legThickeningPercent}%</div>
      <div>Tail Ball Tip Enlargement: +{POODLE_DIMENSIONS.tailBallTipEnlargementPercent}%</div>
      <div>Tail Angle: {POODLE_DIMENSIONS.tailAngleDegrees}° acute</div>
    </div>
  );
};
