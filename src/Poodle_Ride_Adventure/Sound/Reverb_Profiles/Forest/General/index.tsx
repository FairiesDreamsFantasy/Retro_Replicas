import { ReverbProfileConfig } from '../../General';

export const FOREST_CONFIG: ReverbProfileConfig = {
  id: 'forest',
  name: 'Lush Forest',
  category: 'Outdoor',
  decayTime: 1.2,
  preDelay: 0.03,
  wetLevel: 0.25,
  dryLevel: 0.90,
  dampingFrequency: 2800,
  diffusion: 0.95,
  roomSize: 0.70,
  earlyReflectionsGain: 0.15,
  description: 'Dense woodland environment where tree trunks and foliage create soft, highly diffused non-specular acoustic scattering.',
  acousticCharacteristics: ['High Foliage Diffusion', 'Soft Scattering', 'Natural Outdoor Warmth']
};
