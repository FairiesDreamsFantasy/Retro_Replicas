import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../General';
import { NO_EFFECT_CONFIG } from './General';

export * from './General';

export const NoEffectProfile: ReverbProfileDefinition = {
  config: NO_EFFECT_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, NO_EFFECT_CONFIG)
};
