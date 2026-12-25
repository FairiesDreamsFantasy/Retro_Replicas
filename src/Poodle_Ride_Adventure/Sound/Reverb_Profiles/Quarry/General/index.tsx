import { ReverbProfileConfig } from '../../General';

export const QUARRY_CONFIG: ReverbProfileConfig = {
  id: 'quarry',
  name: 'Open Quarry Pit',
  category: 'Outdoor',
  decayTime: 3.2,
  preDelay: 0.08,
  wetLevel: 0.45,
  dryLevel: 0.75,
  dampingFrequency: 5500,
  diffusion: 0.65,
  roomSize: 0.85,
  earlyReflectionsGain: 0.80,
  description: 'Deep excavated stone quarry surrounded by sheer vertical rock walls with sharp, high-intensity acoustic rebounds.',
  acousticCharacteristics: ['Sheer Rock Rebound', 'High Intensity Early Reflections', 'Hard Excavation Acoustics']
};
