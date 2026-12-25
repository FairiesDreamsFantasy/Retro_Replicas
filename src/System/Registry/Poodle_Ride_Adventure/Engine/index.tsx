import React from 'react';
import { POODLE_GAME_ENGINE_CONFIG, PoodleGameEngineInfo } from './General';

export * from './General';

export const PoodleGameEngineCard: React.FC = () => {
  return (
    <div className="p-3 bg-stone-900/80 border border-white/10 rounded-lg text-xs font-mono text-stone-300">
      <div className="text-pink-400 font-bold mb-1">POODLE RIDE GAME ENGINE MATRIX</div>
      <div>Tick Rate: {POODLE_GAME_ENGINE_CONFIG.tickRateHz} Hz</div>
      <div>Grid Size: {POODLE_GAME_ENGINE_CONFIG.gridDimensionFt}x{POODLE_GAME_ENGINE_CONFIG.gridDimensionFt} ft</div>
      <div>Move Cooldown: {POODLE_GAME_ENGINE_CONFIG.moveCooldownMs}ms</div>
      <div>Diurnal Speed: {POODLE_GAME_ENGINE_CONFIG.timeProgressionFactor}x</div>
    </div>
  );
};
