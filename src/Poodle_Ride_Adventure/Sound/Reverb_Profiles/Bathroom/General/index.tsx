import { ReverbProfileConfig } from '../../General';

export const BATHROOM_CONFIG: ReverbProfileConfig = {
  id: 'bathroom',
  name: 'Bathroom',
  category: 'Indoor',
  decayTime: 1.8,
  preDelay: 0.008,
  wetLevel: 0.45,
  dryLevel: 0.75,
  dampingFrequency: 12000,
  diffusion: 0.50,
  roomSize: 0.25,
  earlyReflectionsGain: 0.75,
  description: 'Tiled and porcelain enclosed sanctuary with high-frequency reflection and brilliant resonance.',
  acousticCharacteristics: ['Tile Resonance', 'High Flutter Echo', 'Brilliant Highs']
};
