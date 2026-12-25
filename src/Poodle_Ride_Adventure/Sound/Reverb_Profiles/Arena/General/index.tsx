import { ReverbProfileConfig } from '../../General';

export const ARENA_CONFIG: ReverbProfileConfig = {
  id: 'arena',
  name: 'Grand Arena',
  category: 'Enclosed',
  decayTime: 4.0,
  preDelay: 0.05,
  wetLevel: 0.45,
  dryLevel: 0.75,
  dampingFrequency: 5000,
  diffusion: 0.85,
  roomSize: 0.95,
  earlyReflectionsGain: 0.65,
  description: 'Enclosed multi-tiered sports and concert arena with massive seating terraces, cavernous dispersion, and dramatic presence.',
  acousticCharacteristics: ['Stadium Scale', 'Tiered Dispersion', 'Concert Dynamics']
};
