export interface PoodleGameEngineInfo {
  engineName: string;
  version: string;
  tickRateHz: number;
  gridDimensionFt: number;
  moveCooldownMs: number;
  timeProgressionFactor: number;
  supportedEnvironments: string[];
}

export const POODLE_GAME_ENGINE_CONFIG: PoodleGameEngineInfo = {
  engineName: 'Poodle Ride 64-Bit Simulation Engine',
  version: '2.4.0',
  tickRateHz: 60,
  gridDimensionFt: 400,
  moveCooldownMs: 150,
  timeProgressionFactor: 1.0,
  supportedEnvironments: ['Foyer', 'Garden']
};
