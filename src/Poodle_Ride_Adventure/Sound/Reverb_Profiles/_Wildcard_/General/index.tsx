import { ReverbProfileConfig, ReverbProfileDefinition, synthesizeImpulseResponse } from '../../General';

export interface WildcardMorphParameters {
  decayTime?: number;
  preDelay?: number;
  wetLevel?: number;
  dryLevel?: number;
  dampingFrequency?: number;
  diffusion?: number;
  roomSize?: number;
  earlyReflectionsGain?: number;
}

export const WILDCARD_DEFAULT_CONFIG: ReverbProfileConfig = {
  id: '_wildcard_',
  name: 'Dynamic Wildcard Reverb Matrix',
  category: 'Dynamic',
  decayTime: 2.0,
  preDelay: 0.02,
  wetLevel: 0.35,
  dryLevel: 0.85,
  dampingFrequency: 5000,
  diffusion: 0.75,
  roomSize: 0.5,
  earlyReflectionsGain: 0.4,
  description: 'Fully parameterized dynamic acoustic transformer supporting real-time profile morphing and cross-fading.',
  acousticCharacteristics: ['Dynamic Parameterization', 'Continuous Interpolation', 'Runtime Morphing']
};

/**
 * Creates a dynamically customized wildcard reverb profile.
 */
export function createCustomWildcardProfile(
  customOverrides: Partial<ReverbProfileConfig> = {}
): ReverbProfileDefinition {
  const mergedConfig: ReverbProfileConfig = {
    ...WILDCARD_DEFAULT_CONFIG,
    ...customOverrides,
    id: customOverrides.id || '_wildcard_custom_' + Date.now(),
    category: 'Dynamic'
  };

  return {
    config: mergedConfig,
    generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, mergedConfig)
  };
}

/**
 * Mathematically linearly/exponentially morphs between two reverb profiles by an interpolation factor alpha (0.0 to 1.0).
 */
export function morphReverbProfiles(
  profileA: ReverbProfileConfig,
  profileB: ReverbProfileConfig,
  alpha: number
): ReverbProfileConfig {
  const clampAlpha = Math.max(0, Math.min(1, alpha));
  const lerp = (a: number, b: number) => a + (b - a) * clampAlpha;

  return {
    id: `morphed_${profileA.id}_${profileB.id}_${Math.round(clampAlpha * 100)}`,
    name: `Morph: ${profileA.name} ↔ ${profileB.name} (${Math.round(clampAlpha * 100)}%)`,
    category: 'Dynamic',
    decayTime: lerp(profileA.decayTime, profileB.decayTime),
    preDelay: lerp(profileA.preDelay, profileB.preDelay),
    wetLevel: lerp(profileA.wetLevel, profileB.wetLevel),
    dryLevel: lerp(profileA.dryLevel, profileB.dryLevel),
    dampingFrequency: lerp(profileA.dampingFrequency, profileB.dampingFrequency),
    diffusion: lerp(profileA.diffusion, profileB.diffusion),
    roomSize: lerp(profileA.roomSize, profileB.roomSize),
    earlyReflectionsGain: lerp(profileA.earlyReflectionsGain, profileB.earlyReflectionsGain),
    description: `Dynamic acoustic interpolation between ${profileA.name} and ${profileB.name}.`,
    acousticCharacteristics: [
      ...profileA.acousticCharacteristics.slice(0, 1),
      ...profileB.acousticCharacteristics.slice(0, 1),
      'Morphed Interpolation'
    ]
  };
}
