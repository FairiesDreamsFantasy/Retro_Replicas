import React from 'react';

export type ReverbCategory = 'Indoor' | 'Outdoor' | 'Enclosed' | 'Special' | 'Dynamic';

export interface ReverbProfileConfig {
  id: string;
  name: string;
  category: ReverbCategory;
  decayTime: number; // in seconds
  preDelay: number; // in seconds
  wetLevel: number; // 0.0 to 1.0
  dryLevel: number; // 0.0 to 1.0
  dampingFrequency: number; // in Hz
  diffusion: number; // 0.0 to 1.0
  roomSize: number; // 0.0 to 1.0
  earlyReflectionsGain: number; // 0.0 to 1.0
  description: string;
  acousticCharacteristics: string[];
}

export interface ReverbProfileDefinition {
  config: ReverbProfileConfig;
  generateImpulseResponse: (ctx: AudioContext) => AudioBuffer;
  applyReverb?: (ctx: AudioContext, input: AudioNode, output: AudioNode) => {
    convolver: ConvolverNode;
    wetGain: GainNode;
    dryGain: GainNode;
  };
}

/**
 * Mathematically synthesizes a pristine impulse response buffer based on the acoustic profile.
 */
export function synthesizeImpulseResponse(ctx: AudioContext, config: ReverbProfileConfig): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * Math.max(0.05, config.decayTime)));
  const impulseBuffer = ctx.createBuffer(2, length, sampleRate);
  
  const left = impulseBuffer.getChannelData(0);
  const right = impulseBuffer.getChannelData(1);

  if (config.decayTime <= 0.01 || config.wetLevel <= 0.001) {
    // Return silent buffer for No_Effect
    return impulseBuffer;
  }

  const preDelaySamples = Math.floor(sampleRate * config.preDelay);
  const decayRate = -6.907755 / (config.decayTime * sampleRate); // ln(0.001) for -60dB decay (RT60)

  // Damping factor calculation (simple low-pass filter simulation in time-domain)
  const dampingWeight = Math.min(1.0, Math.max(0.05, config.dampingFrequency / (sampleRate / 2)));
  let prevL = 0;
  let prevR = 0;

  for (let i = 0; i < length; i++) {
    if (i < preDelaySamples) {
      left[i] = 0;
      right[i] = 0;
      continue;
    }

    const t = i - preDelaySamples;
    // Exponential envelope for natural acoustic decay
    const envelope = Math.exp(decayRate * t);

    // White noise core with diffusion modulation
    let rawL = (Math.random() * 2 - 1);
    let rawR = (Math.random() * 2 - 1);

    // Early reflection slapback injections
    if (t < sampleRate * 0.08) {
      const earlyCoeff = Math.cos((t / (sampleRate * 0.08)) * (Math.PI / 2)) * config.earlyReflectionsGain;
      rawL += (Math.random() * 2 - 1) * earlyCoeff;
      rawR += (Math.random() * 2 - 1) * earlyCoeff;
    }

    // Single-pole lowpass filter for high-frequency damping over distance/surfaces
    prevL = prevL + dampingWeight * (rawL * envelope - prevL);
    prevR = prevR + dampingWeight * (rawR * envelope - prevR);

    // Stereo decorrelation using diffusion factor
    left[i] = prevL * config.diffusion + (1 - config.diffusion) * ((prevL + prevR) * 0.5);
    right[i] = prevR * config.diffusion + (1 - config.diffusion) * ((prevL + prevR) * 0.5);
  }

  return impulseBuffer;
}

export const ReverbProfileCard: React.FC<{
  profile: ReverbProfileConfig;
  isActive?: boolean;
  onSelect?: () => void;
}> = ({ profile, isActive, onSelect }) => {
  return (
    <div
      onClick={onSelect}
      className={`p-3 rounded-xl border transition-all cursor-pointer ${
        isActive
          ? 'bg-emerald-950/40 border-emerald-500/60 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
          : 'bg-stone-900/60 border-white/5 hover:border-white/20'
      }`}
    >
      <div className="flex justify-between items-start">
        <div>
          <div className="text-white font-bold text-xs">{profile.name}</div>
          <div className="text-[10px] text-stone-400">{profile.category} • RT60: {profile.decayTime.toFixed(2)}s</div>
        </div>
        <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-stone-300 font-mono">
          {(profile.wetLevel * 100).toFixed(0)}% wet
        </span>
      </div>
      <p className="text-[11px] text-stone-400 mt-1 line-clamp-2">{profile.description}</p>
    </div>
  );
};
