import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../General';
import { FOREST_CONFIG } from './General';

export * from './General';

export const ForestProfile: ReverbProfileDefinition = {
  config: FOREST_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, FOREST_CONFIG)
};
