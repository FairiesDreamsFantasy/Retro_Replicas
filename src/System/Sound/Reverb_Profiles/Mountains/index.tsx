import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../General';
import { MOUNTAINS_CONFIG } from './General';

export * from './General';

export const MountainsProfile: ReverbProfileDefinition = {
  config: MOUNTAINS_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, MOUNTAINS_CONFIG)
};
