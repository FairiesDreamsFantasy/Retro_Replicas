import { ReverbProfileConfig } from '../../General';

export const CITY_CONFIG: ReverbProfileConfig = {
  id: 'city',
  name: 'Metropolitan City',
  category: 'Outdoor',
  decayTime: 2.2,
  preDelay: 0.05,
  wetLevel: 0.30,
  dryLevel: 0.85,
  dampingFrequency: 4500,
  diffusion: 0.70,
  roomSize: 0.90,
  earlyReflectionsGain: 0.40,
  description: 'Sprawling metropolitan grid with tall glass and steel buildings producing distant multi-path slapbacks and atmospheric dispersion.',
  acousticCharacteristics: ['Distant Facade Slap', 'Multi-Path Reflections', 'Wide Urban Spread']
};
