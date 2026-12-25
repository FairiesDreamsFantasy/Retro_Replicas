import { SoundManager as GlobalSoundManager } from '../../../../Sound/SoundManager';

export * from './General';
export * from './64-Bit';
export * from './Master_Volume_Control';
export * from './Stereo';
export * from './Surround_Sound';
export * from './Reverb_Profiles';
export * from './Engine';
export * from './BGM';
export * from './SFX';
export * from './TTS';
export * from './HD';

export class PoodleSoundEngine extends GlobalSoundManager {
  constructor(amplification = 1.68) {
    super(amplification);
  }
}

export const poodleAudio = new PoodleSoundEngine(1.68);
