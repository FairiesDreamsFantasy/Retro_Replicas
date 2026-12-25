import { ReverbProfileConfig } from '../../General';

export const SEWER_PIPE_CONFIG: ReverbProfileConfig = {
  id: 'sewer_pipe',
  name: 'Sewer Pipe Waveguide',
  category: 'Enclosed',
  decayTime: 3.0,
  preDelay: 0.01,
  wetLevel: 0.60,
  dryLevel: 0.60,
  dampingFrequency: 5000,
  diffusion: 0.40,
  roomSize: 0.30,
  earlyReflectionsGain: 0.90,
  description: 'Cylindrical hollow drainage waveguide generating intense tonal standing waves, metallic resonance, and tube flutter.',
  acousticCharacteristics: ['Cylindrical Waveguide', 'Metallic Resonance', 'Intense Tube Flutter']
};
