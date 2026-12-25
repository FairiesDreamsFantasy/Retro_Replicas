import { ReverbProfileConfig } from '../../General';

export const GENERIC_CONFIG: ReverbProfileConfig = {
  id: 'generic',
  name: 'Generic Room',
  category: 'Indoor',
  decayTime: 1.493,
  preDelay: 0.02,
  wetLevel: 0.30,
  dryLevel: 0.85,
  dampingFrequency: 5000,
  diffusion: 0.75,
  roomSize: 0.5,
  earlyReflectionsGain: 0.35,
  description: 'Balanced, natural studio-quality acoustic room simulation with moderate absorption.',
  acousticCharacteristics: ['Smooth Decay', 'Balanced RT60', 'Studio Standard']
};
