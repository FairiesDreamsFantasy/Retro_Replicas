import { ReverbProfileConfig } from '../../General';

export const STONE_ROOM_CONFIG: ReverbProfileConfig = {
  id: 'stone_room',
  name: 'Stone Room',
  category: 'Indoor',
  decayTime: 2.3,
  preDelay: 0.02,
  wetLevel: 0.40,
  dryLevel: 0.80,
  dampingFrequency: 6000,
  diffusion: 0.70,
  roomSize: 0.60,
  earlyReflectionsGain: 0.60,
  description: 'Massive stone-walled hall with heavy acoustic mass, dense reflections, and low absorption.',
  acousticCharacteristics: ['Heavy Mass', 'Dense Reflections', 'Low Absorption']
};
