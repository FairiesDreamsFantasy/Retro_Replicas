import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../General';
import { SEWER_PIPE_CONFIG } from './General';

export * from './General';

export const SewerPipeProfile: ReverbProfileDefinition = {
  config: SEWER_PIPE_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, SEWER_PIPE_CONFIG)
};
