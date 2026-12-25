import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../General';
import { ALLEY_CONFIG } from './General';

export * from './General';

export const AlleyProfile: ReverbProfileDefinition = {
  config: ALLEY_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, ALLEY_CONFIG)
};
