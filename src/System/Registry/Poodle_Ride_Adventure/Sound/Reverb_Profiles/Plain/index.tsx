import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../General';
import { PLAIN_CONFIG } from './General';

export * from './General';

export const PlainProfile: ReverbProfileDefinition = {
  config: PLAIN_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, PLAIN_CONFIG)
};
