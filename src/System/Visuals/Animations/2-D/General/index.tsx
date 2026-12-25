import React from 'react';

export interface Anim2DGeneralProps {
  spritesheetCount: number;
  frameRate: number;
}

export const Anim2DGeneralDisplay: React.FC<Anim2DGeneralProps> = ({
  spritesheetCount,
  frameRate
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg flex justify-between text-xs font-mono text-stone-400">
      <span>2D SPRITES: <strong className="text-white">{spritesheetCount}</strong></span>
      <span>FRAME RATE: <strong className="text-pink-400">{frameRate} FPS</strong></span>
    </div>
  );
};
