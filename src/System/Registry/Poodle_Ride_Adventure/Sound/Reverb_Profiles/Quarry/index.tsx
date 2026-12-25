import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../General';
import { QUARRY_CONFIG } from './General';

export * from './General';

export const QuarryProfile: ReverbProfileDefinition = {
  config: QUARRY_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, QUARRY_CONFIG)
};
