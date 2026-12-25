import { ReverbProfileConfig } from '../../General';

export const MOUNTAINS_CONFIG: ReverbProfileConfig = {
  id: 'mountains',
  name: 'Mountain Valley',
  category: 'Outdoor',
  decayTime: 4.5,
  preDelay: 0.12,
  wetLevel: 0.40,
  dryLevel: 0.80,
  dampingFrequency: 3000,
  diffusion: 0.70,
  roomSize: 1.0,
  earlyReflectionsGain: 0.85,
  description: 'Deep alpine valley framed by immense granite cliff faces with pronounced discrete slapback echoes and long reverberant travel.',
  acousticCharacteristics: ['Discrete Cliff Slapback', 'Long Delay Times', 'Alpine Echo Valley']
};
