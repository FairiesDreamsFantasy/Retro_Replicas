import React from 'react';
import { POODLE_GAME_ENGINE_CONFIG } from './General';
import { PHYSICAL_CONSTANTS, PHYSICS_GAIT_CONFIG } from './Physics';
import { ROOMS_ACOUSTIC_PROFILES, calculateSabineRT60 } from './Acoustics';
import { POODLE_BIOMETRICS, calculateMetabolicStrideCost } from './Kinematics';

export * from './General';
export * from './Physics';
export * from './Acoustics';
export * from './Kinematics';
export * from './Graphical_Renderer';

export const PoodleGameEngineCard: React.FC = () => {
  const foyerRT60 = calculateSabineRT60(ROOMS_ACOUSTIC_PROFILES.Foyer);
  const playgroundRT60 = calculateSabineRT60(ROOMS_ACOUSTIC_PROFILES.West_Blue_Carpeted_Playground);
  const metabolicCost = calculateMetabolicStrideCost(POODLE_BIOMETRICS.massKg);

  return (
    <div className="p-3 bg-stone-900/80 border border-white/10 rounded-lg text-xs font-mono text-stone-300 space-y-2">
      <div className="text-pink-400 font-bold border-b border-white/10 pb-1">POODLE RIDE GAME ENGINE MATRIX</div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1">
        <div>Tick Rate: <span className="text-white">{POODLE_GAME_ENGINE_CONFIG.tickRateHz} Hz</span></div>
        <div>Grid Size: <span className="text-white">{POODLE_GAME_ENGINE_CONFIG.gridDimensionFt}² ft</span></div>
        <div>Move Cooldown: <span className="text-white">{POODLE_GAME_ENGINE_CONFIG.moveCooldownMs}ms</span></div>
        <div>Diurnal Speed: <span className="text-white">{POODLE_GAME_ENGINE_CONFIG.timeProgressionFactor}x</span></div>
      </div>
      <div className="text-[10px] text-stone-400 border-t border-white/5 pt-1 space-y-0.5">
        <div className="text-pink-300 font-semibold uppercase tracking-wider text-[9px]">Acoustic & Kinematic Standards</div>
        <div>Standard Gravity: <span className="text-white">{PHYSICAL_CONSTANTS.G_EARTH.toFixed(6)} ft/s²</span></div>
        <div>Speed of Sound: <span className="text-white">{PHYSICAL_CONSTANTS.SPEED_OF_SOUND_CST.toFixed(2)} ft/s</span></div>
        <div>Trot Stride Constant: <span className="text-white">{PHYSICS_GAIT_CONFIG.strideFeet.toFixed(2)} ft</span></div>
        <div>Active Velocity: <span className="text-white">{PHYSICS_GAIT_CONFIG.velocityFeetPerSecond.toFixed(2)} ft/s</span></div>
      </div>
      <div className="text-[10px] text-stone-400 border-t border-white/5 pt-1 space-y-0.5">
        <div className="text-pink-300 font-semibold uppercase tracking-wider text-[9px]">Calculated Physics Insights</div>
        <div>Foyer RT60 Decay: <span className="text-white">{foyerRT60.toFixed(3)}s</span></div>
        <div>Playground RT60: <span className="text-white">{playgroundRT60.toFixed(3)}s</span></div>
        <div>Metabolic Cost / Stride: <span className="text-white">{metabolicCost.toFixed(2)} J</span></div>
        <div>Poodle Mass Constant: <span className="text-white">{POODLE_BIOMETRICS.massKg} kg</span></div>
      </div>
    </div>
  );
};

