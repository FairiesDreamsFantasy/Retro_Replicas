import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../General';
import { LIVING_ROOM_CONFIG } from './General';

export * from './General';

export const LivingRoomProfile: ReverbProfileDefinition = {
  config: LIVING_ROOM_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, LIVING_ROOM_CONFIG)
};
