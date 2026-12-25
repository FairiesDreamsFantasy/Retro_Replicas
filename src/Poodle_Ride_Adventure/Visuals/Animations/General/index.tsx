export interface PoodleVisualAnimationsInfo {
  diurnalTransitions: string;
  tailWagFrequencyHz: number;
  depthPerspective: string;
  lightingModes: string[];
}

export const POODLE_VISUAL_ANIMATION_PROFILES: PoodleVisualAnimationsInfo = {
  diurnalTransitions: 'Continuous 24-Hour Solar/Lunar Interpolation',
  tailWagFrequencyHz: 15,
  depthPerspective: 'Inverse Depth with 400ft Grid Normalization',
  lightingModes: ['Day', 'Golden Hour', 'Sunset', 'Dusk', 'Night', 'Dawn']
};
