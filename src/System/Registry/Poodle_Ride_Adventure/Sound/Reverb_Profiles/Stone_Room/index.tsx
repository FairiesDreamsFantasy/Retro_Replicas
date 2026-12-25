import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../General';
import { STONE_ROOM_CONFIG } from './General';

export * from './General';

export const StoneRoomProfile: ReverbProfileDefinition = {
  config: STONE_ROOM_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, STONE_ROOM_CONFIG)
};
