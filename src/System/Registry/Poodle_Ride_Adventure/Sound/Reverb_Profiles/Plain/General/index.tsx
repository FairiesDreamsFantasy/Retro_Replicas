import { ReverbProfileConfig } from '../../General';

export const PLAIN_CONFIG: ReverbProfileConfig = {
  id: 'plain',
  name: 'Open Plains',
  category: 'Outdoor',
  decayTime: 0.3,
  preDelay: 0.005,
  wetLevel: 0.05,
  dryLevel: 0.98,
  dampingFrequency: 1500,
  diffusion: 0.90,
  roomSize: 1.0,
  earlyReflectionsGain: 0.05,
  description: 'Expansive open savanna or grassland with virtually no vertical reflective boundaries; sound energy dissipates freely into the atmosphere.',
  acousticCharacteristics: ['Free Air Dissipation', 'Zero Vertical Reflection', 'Dry Ground Boundary']
};
