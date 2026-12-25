import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../General';
import { CAVE_CONFIG } from './General';

export * from './General';

export const CaveProfile: ReverbProfileDefinition = {
  config: CAVE_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, CAVE_CONFIG)
};
