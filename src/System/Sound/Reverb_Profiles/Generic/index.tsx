import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../General';
import { GENERIC_CONFIG } from './General';

export * from './General';

export const GenericProfile: ReverbProfileDefinition = {
  config: GENERIC_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, GENERIC_CONFIG)
};
