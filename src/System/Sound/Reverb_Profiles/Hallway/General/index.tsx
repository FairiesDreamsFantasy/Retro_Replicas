import { ReverbProfileConfig } from '../../General';

export const HALLWAY_CONFIG: ReverbProfileConfig = {
  id: 'hallway',
  name: 'Hallway (Hard Surface)',
  category: 'Indoor',
  decayTime: 1.5,
  preDelay: 0.015,
  wetLevel: 0.35,
  dryLevel: 0.8,
  dampingFrequency: 7500,
  diffusion: 0.65,
  roomSize: 0.45,
  earlyReflectionsGain: 0.5,
  description: 'Long corridor with hard plaster or wood walls producing rapid directional reflections and bright flutter echoes.',
  acousticCharacteristics: ['Directional Reflection', 'Bright Flutter', 'Corridor Acoustics']
};
