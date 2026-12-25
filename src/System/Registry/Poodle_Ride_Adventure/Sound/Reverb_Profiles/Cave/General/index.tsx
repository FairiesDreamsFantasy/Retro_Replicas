import { ReverbProfileConfig } from '../../General';

export const CAVE_CONFIG: ReverbProfileConfig = {
  id: 'cave',
  name: 'Subterranean Cave',
  category: 'Enclosed',
  decayTime: 3.8,
  preDelay: 0.04,
  wetLevel: 0.55,
  dryLevel: 0.70,
  dampingFrequency: 3500,
  diffusion: 0.85,
  roomSize: 0.80,
  earlyReflectionsGain: 0.55,
  description: 'Vast underground cavern with irregular rocky surfaces, massive low-end modal resonances, and a deep lingering tail.',
  acousticCharacteristics: ['Cavernous Resonance', 'Low-End Build', 'Long Decay Tail']
};
