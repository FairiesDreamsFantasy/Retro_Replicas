import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../General';
import { BATHROOM_CONFIG } from './General';

export * from './General';

export const BathroomProfile: ReverbProfileDefinition = {
  config: BATHROOM_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, BATHROOM_CONFIG)
};
