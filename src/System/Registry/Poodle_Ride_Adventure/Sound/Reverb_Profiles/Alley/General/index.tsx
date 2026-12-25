import { ReverbProfileConfig } from '../../General';

export const ALLEY_CONFIG: ReverbProfileConfig = {
  id: 'alley',
  name: 'Urban Alley',
  category: 'Outdoor',
  decayTime: 1.6,
  preDelay: 0.012,
  wetLevel: 0.35,
  dryLevel: 0.85,
  dampingFrequency: 6500,
  diffusion: 0.60,
  roomSize: 0.40,
  earlyReflectionsGain: 0.65,
  description: 'Narrow urban passageway enclosed by brick and masonry walls, with open-air vertical dispersion and rapid lateral slap.',
  acousticCharacteristics: ['Asymmetrical Outdoor Slap', 'Lateral Brick Flutter', 'Open Top Dispersion']
};
