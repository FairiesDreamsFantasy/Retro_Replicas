import { ReverbProfileConfig } from '../../General';

export const STONE_CORRIDOR_CONFIG: ReverbProfileConfig = {
  id: 'stone_corridor',
  name: 'Stone Corridor',
  category: 'Indoor',
  decayTime: 2.7,
  preDelay: 0.025,
  wetLevel: 0.45,
  dryLevel: 0.75,
  dampingFrequency: 7000,
  diffusion: 0.60,
  roomSize: 0.65,
  earlyReflectionsGain: 0.70,
  description: 'Elongated corridor built with solid granite blocks generating sustained directional echoes and strong flutter.',
  acousticCharacteristics: ['Directional Waveguide', 'Granite Flutter', 'Longitudinal Echo']
};
