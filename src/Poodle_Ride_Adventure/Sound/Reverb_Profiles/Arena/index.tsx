import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../General';
import { ARENA_CONFIG } from './General';

export * from './General';

export const ArenaProfile: ReverbProfileDefinition = {
  config: ARENA_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, ARENA_CONFIG)
};
