import { ReverbProfileConfig } from '../../General';

export const PARKING_LOT_CONFIG: ReverbProfileConfig = {
  id: 'parking_lot',
  name: 'Underground Parking Garage',
  category: 'Enclosed',
  decayTime: 2.5,
  preDelay: 0.02,
  wetLevel: 0.35,
  dryLevel: 0.80,
  dampingFrequency: 4000,
  diffusion: 0.60,
  roomSize: 0.70,
  earlyReflectionsGain: 0.70,
  description: 'Reinforced low-ceiling concrete parking deck creating dense lateral reflections, tire-screech resonance, and mechanical echoes.',
  acousticCharacteristics: ['Low Ceiling Slap', 'Dense Concrete Reflections', 'Garage Flutter']
};
