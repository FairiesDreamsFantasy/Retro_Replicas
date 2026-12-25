import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../General';
import { STONE_CORRIDOR_CONFIG } from './General';

export * from './General';

export const StoneCorridorProfile: ReverbProfileDefinition = {
  config: STONE_CORRIDOR_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, STONE_CORRIDOR_CONFIG)
};
