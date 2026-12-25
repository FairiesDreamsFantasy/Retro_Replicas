import React, { useState } from 'react';
import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../General';

import {
  WILDCARD_DEFAULT_CONFIG,
  WildcardMorphParameters,
  createCustomWildcardProfile,
  morphReverbProfiles
} from './General';

export * from './General';

export const WildcardProfile: ReverbProfileDefinition = {
  config: WILDCARD_DEFAULT_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, WILDCARD_DEFAULT_CONFIG)
};

export interface WildcardReverbInspectorProps {
  onApplyCustomConfig?: (config: typeof WILDCARD_DEFAULT_CONFIG) => void;
}

export const WildcardReverbInspector: React.FC<WildcardReverbInspectorProps> = ({
  onApplyCustomConfig
}) => {
  const [decayTime, setDecayTime] = useState<number>(2.0);
  const [wetLevel, setWetLevel] = useState<number>(0.35);
  const [damping, setDamping] = useState<number>(5000);
  const [roomSize, setRoomSize] = useState<number>(0.5);

  const handleApply = () => {
    const custom = createCustomWildcardProfile({
      decayTime,
      wetLevel,
      dampingFrequency: damping,
      roomSize,
      name: `Wildcard (RT60: ${decayTime.toFixed(1)}s, Wet: ${Math.round(wetLevel * 100)}%)`
    });
    onApplyCustomConfig?.(custom.config);
  };

  return (
    <div className="p-4 bg-stone-950/80 border border-pink-500/30 rounded-2xl space-y-3 text-xs">
      <div className="flex justify-between items-center">
        <span className="font-bold uppercase tracking-wider text-pink-400 text-[10px]">
          Dynamic Wildcard Matrix Controls
        </span>
        <span className="text-[10px] text-stone-400 font-mono">RT60: {decayTime.toFixed(2)}s</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-stone-400 text-[10px] block mb-1">Decay Time: {decayTime.toFixed(1)}s</label>
          <input
            type="range"
            min="0.1"
            max="8.0"
            step="0.1"
            value={decayTime}
            onChange={(e) => setDecayTime(parseFloat(e.target.value))}
            className="w-full accent-pink-500"
          />
        </div>

        <div>
          <label className="text-stone-400 text-[10px] block mb-1">Wet Mix: {Math.round(wetLevel * 100)}%</label>
          <input
            type="range"
            min="0.0"
            max="1.0"
            step="0.05"
            value={wetLevel}
            onChange={(e) => setWetLevel(parseFloat(e.target.value))}
            className="w-full accent-pink-500"
          />
        </div>

        <div>
          <label className="text-stone-400 text-[10px] block mb-1">HF Damping: {damping} Hz</label>
          <input
            type="range"
            min="1000"
            max="16000"
            step="500"
            value={damping}
            onChange={(e) => setDamping(parseInt(e.target.value))}
            className="w-full accent-pink-500"
          />
        </div>

        <div>
          <label className="text-stone-400 text-[10px] block mb-1">Room Scale: {Math.round(roomSize * 100)}%</label>
          <input
            type="range"
            min="0.1"
            max="1.0"
            step="0.05"
            value={roomSize}
            onChange={(e) => setRoomSize(parseFloat(e.target.value))}
            className="w-full accent-pink-500"
          />
        </div>
      </div>

      <button
        onClick={handleApply}
        className="w-full py-2 bg-pink-600 hover:bg-pink-500 text-white font-bold rounded-lg transition-colors text-[11px]"
      >
        Synthesize Wildcard Impulse
      </button>
    </div>
  );
};
