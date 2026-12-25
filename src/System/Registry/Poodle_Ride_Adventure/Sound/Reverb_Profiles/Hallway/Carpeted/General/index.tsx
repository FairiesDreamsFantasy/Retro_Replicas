import { ReverbProfileConfig } from '../../../General';

export const CARPETED_HALLWAY_CONFIG: ReverbProfileConfig = {
  id: 'hallway_carpeted',
  name: 'Hallway (Carpeted)',
  category: 'Indoor',
  decayTime: 0.8,
  preDelay: 0.015,
  wetLevel: 0.20,
  dryLevel: 0.90,
  dampingFrequency: 2200,
  diffusion: 0.80,
  roomSize: 0.40,
  earlyReflectionsGain: 0.25,
  description: 'Carpeted long corridor with substantial high-frequency absorption and softened footstep reflections.',
  acousticCharacteristics: ['High Absorption', 'Muffled Flutter', 'Warm Corridor']
};
