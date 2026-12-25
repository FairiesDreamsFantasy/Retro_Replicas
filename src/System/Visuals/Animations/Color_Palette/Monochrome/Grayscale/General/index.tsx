import React from 'react';

export interface MonochromeGeneralProps {
  levels: number;
  gamma: number;
}

export const MonochromeGeneralDisplay: React.FC<MonochromeGeneralProps> = ({
  levels,
  gamma
}) => {
  return (
    <div className="bg-stone-900 border border-white/5 p-3 rounded-lg flex justify-between text-xs font-mono text-stone-400">
      <span>SHADES: <strong className="text-white">{levels} Levels</strong></span>
      <span>GAMMA CURVE: <strong className="text-emerald-400">{gamma.toFixed(1)}</strong></span>
    </div>
  );
};
