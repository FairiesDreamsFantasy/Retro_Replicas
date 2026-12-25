import { SoundManager as GlobalSoundManager } from '../../Sound/SoundManager';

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

// Export specialized Poodle Ride Adventure Sound Engine with 1.68x amplification default
export class PoodleSoundEngine extends GlobalSoundManager {
  constructor(amplification = 1.68) {
    super(amplification);
    // Scientifically and precisely boost ambience and sound effects by 20% (1.20x multiplier)
    // Default sfxGain value is 0.95 => 0.95 * 1.20 = 1.14 precisely
    // Default ambientGain value is 0.85 => 0.85 * 1.20 = 1.02 precisely
    this.setSFXVolume(1.14);
    this.setAmbientVolume(1.02);
  }
}

export const poodleAudio = new PoodleSoundEngine(1.68);
