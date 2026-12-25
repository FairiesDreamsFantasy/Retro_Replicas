import { ReverbProfileDefinition, synthesizeImpulseResponse } from '../General';
import { CITY_CONFIG } from './General';

export * from './General';

export const CityProfile: ReverbProfileDefinition = {
  config: CITY_CONFIG,
  generateImpulseResponse: (ctx: AudioContext) => synthesizeImpulseResponse(ctx, CITY_CONFIG)
};
