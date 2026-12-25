import { ReverbProfileConfig } from '../../General';

export const NO_EFFECT_CONFIG: ReverbProfileConfig = {
  id: 'no_effect',
  name: 'No Effect (Direct)',
  category: 'Special',
  decayTime: 0.0,
  preDelay: 0.0,
  wetLevel: 0.0,
  dryLevel: 1.0,
  dampingFrequency: 20000,
  diffusion: 0.0,
  roomSize: 0.0,
  earlyReflectionsGain: 0.0,
  description: 'Pure, unprocessed anechoic direct sound with zero reverberant coloration.',
  acousticCharacteristics: ['Zero Reflection', '100% Direct Path', 'Anechoic']
};
