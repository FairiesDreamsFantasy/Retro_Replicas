import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../../General';
import { CARPETED_HALLWAY_CONFIG } from './General';

export * from './General';

export const CarpetedHallwayProfile: ReverbProfileDefinition = {
  config: CARPETED_HALLWAY_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, CARPETED_HALLWAY_CONFIG)
};
