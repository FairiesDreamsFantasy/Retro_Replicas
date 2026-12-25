import { ReverbProfileConfig } from '../../General';

export const LIVING_ROOM_CONFIG: ReverbProfileConfig = {
  id: 'living_room',
  name: 'Living Room',
  category: 'Indoor',
  decayTime: 0.5,
  preDelay: 0.01,
  wetLevel: 0.25,
  dryLevel: 0.90,
  dampingFrequency: 3000,
  diffusion: 0.85,
  roomSize: 0.35,
  earlyReflectionsGain: 0.20,
  description: 'Furnished domestic living space with rugs, soft furniture, and warm rapid decay.',
  acousticCharacteristics: ['Furnished Absorption', 'Warm Tone', 'Intimate Space']
};
