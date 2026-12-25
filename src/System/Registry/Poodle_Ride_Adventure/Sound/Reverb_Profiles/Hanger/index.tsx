import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../General';
import { HANGER_CONFIG } from './General';

export * from './General';

export const HangerProfile: ReverbProfileDefinition = {
  config: HANGER_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, HANGER_CONFIG)
};
