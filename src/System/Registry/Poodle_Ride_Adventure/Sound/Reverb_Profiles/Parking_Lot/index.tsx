import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../General';
import { PARKING_LOT_CONFIG } from './General';

export * from './General';

export const ParkingLotProfile: ReverbProfileDefinition = {
  config: PARKING_LOT_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, PARKING_LOT_CONFIG)
};
