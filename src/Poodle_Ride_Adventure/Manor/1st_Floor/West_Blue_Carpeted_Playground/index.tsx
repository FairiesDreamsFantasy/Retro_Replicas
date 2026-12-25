import { GameState } from '../../../Logic/GameLogic';
import { Direction } from '../../../../types';
import { SoundManager } from '../../../../Sound/SoundManager';
import { PlaceDefinition, MANOR_METRICS } from '../../General';
import { WEST_PLAYGROUND_SPECS } from './General';

export function drawWestPlayground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: GameState,
  _time: number
) {
  const horizon = height / 2;
  const isNight = state.lightingMode === 'Night';
  const isEvening = state.lightingMode === 'Evening';

  ctx.save();

  // Blue Carpeted Floor
  ctx.fillStyle = isNight ? '#0a192f' : isEvening ? '#172554' : WEST_PLAYGROUND_SPECS.carpetColor;
  ctx.fillRect(0, horizon, width, height / 2);

  // Carpet texture (subtle noise/grain)
  ctx.save();
  ctx.globalAlpha = 0.1;
  for (let i = 0; i < 200; i++) {
    const rx = Math.random() * width;
    const ry = horizon + Math.random() * (height / 2);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(rx, ry, 1, 1);
  }
  ctx.restore();

  // Custom Walls (designed differently)
  ctx.fillStyle = isNight ? '#0f172a' : isEvening ? '#1e293b' : WEST_PLAYGROUND_SPECS.wallColor;
  // Left Wall
  ctx.fillRect(0, 0, width * 0.2, height);
  // Right Wall
  ctx.fillRect(width * 0.8, 0, width * 0.2, height);

  // Ceiling (same height/style as others)
  ctx.fillStyle = isNight ? '#111111' : isEvening ? '#333333' : '#e2e8f0';
  ctx.fillRect(0, 0, width, horizon * 0.4);

  ctx.restore();
}

export function getWestPlaygroundWallDescription(
  x: number,
  y: number,
  direction: Direction,
  _cstDate: Date
): string | null {
  if (direction === 'North' || y >= WEST_PLAYGROUND_SPECS.lengthFeet) {
    return 'The North wall of the blue playground is covered in soft acoustic panels.';
  }
  if (direction === 'South' || y <= 0) {
    return 'The South wall features a series of tall, narrow windows.';
  }
  if (direction === 'West' || x <= 0) {
    return 'The West wall is lined with deep blue padding.';
  }
  if (direction === 'East' || x >= WEST_PLAYGROUND_SPECS.widthFeet) {
    if (y >= MANOR_METRICS.playgroundDoorMinY && y <= MANOR_METRICS.playgroundDoorMaxY) {
      return 'You are facing the doorway back to the Foyer.';
    }
    return 'The East wall has the doorway leading back to the Foyer.';
  }
  return null;
}

export function getWestPlaygroundDoorwayTransition(
  x: number,
  y: number,
  direction: Direction,
  _doorwayStep: number,
  _gridSize: number
) {
  if (direction !== 'East') return null;

  const isAtDoorway = x >= WEST_PLAYGROUND_SPECS.widthFeet && y >= MANOR_METRICS.playgroundDoorMinY && y <= MANOR_METRICS.playgroundDoorMaxY;

  if (isAtDoorway) {
    return {
      nextArea: 'Foyer' as const,
      nextX: 0,
      nextY: y,
      nextDoorwayStep: 0,
      message: 'You returned to the Foyer.'
    };
  }

  return null;
}

export function triggerWestPlaygroundSpatialAudio(
  _x: number,
  y: number,
  _direction: Direction,
  _gridSize: number,
  _cstDate: Date,
  audio: SoundManager
) {
  // Reverb profile usage (conceptualized as part of the audio system)
  if (y === 200) {
    audio.speak('The blue carpeted room has a damp, quiet reverb.', 'EN_US');
  }
}

export const westPlaygroundPlaceDefinition: PlaceDefinition = {
  id: 'West_Blue_Carpeted_Playground',
  name: WEST_PLAYGROUND_SPECS.roomName,
  floorLevel: 1,
  dimensionFeet: { width: WEST_PLAYGROUND_SPECS.widthFeet, length: WEST_PLAYGROUND_SPECS.lengthFeet },
  boundaries: {
    minX: 0,
    maxX: WEST_PLAYGROUND_SPECS.widthFeet,
    minY: 0,
    maxY: WEST_PLAYGROUND_SPECS.lengthFeet
  },
  renderEnvironment: (ctx, width, height, state, time, _cstDate) => {
    drawWestPlayground(ctx, width, height, state, time);
  },
  getWallDescription: getWestPlaygroundWallDescription,
  getDoorwayTransition: getWestPlaygroundDoorwayTransition,
  triggerSpatialAudio: triggerWestPlaygroundSpatialAudio
};

export default westPlaygroundPlaceDefinition;
