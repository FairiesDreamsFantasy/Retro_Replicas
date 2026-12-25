import { ReverbProfileConfig } from '../../General';

export const HANGER_CONFIG: ReverbProfileConfig = {
  id: 'hanger',
  name: 'Aircraft Hangar',
  category: 'Enclosed',
  decayTime: 5.5,
  preDelay: 0.06,
  wetLevel: 0.50,
  dryLevel: 0.70,
  dampingFrequency: 4200,
  diffusion: 0.80,
  roomSize: 1.0,
  earlyReflectionsGain: 0.60,
  description: 'Colossal steel-trussed aircraft hangar with vast air volume, corrugated metal wall reflections, and an immense reverberation time.',
  acousticCharacteristics: ['Vast Air Volume', 'Immense RT60', 'Corrugated Metal Reflections']
};
