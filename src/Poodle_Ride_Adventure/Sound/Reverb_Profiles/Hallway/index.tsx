import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../General';
import { HALLWAY_CONFIG } from './General';

export * from './General';
export * from './Carpeted';

export const HallwayProfile: ReverbProfileDefinition = {
  config: HALLWAY_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, HALLWAY_CONFIG)
};
