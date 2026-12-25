import { GameState } from '../../../Logic/GameLogic';
import { Direction } from '../../../../types';
import { SoundManager } from '../../../../Sound/SoundManager';
import { PlaceDefinition, MANOR_METRICS } from '../../General';
import { EAST_PLAYGROUND_SPECS } from './General';

export function drawEastPlayground(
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

  // White Carpeted Floor
  ctx.fillStyle = isNight ? '#1e293b' : isEvening ? '#cbd5e1' : EAST_PLAYGROUND_SPECS.carpetColor;
  ctx.fillRect(0, horizon, width, height / 2);

  // Carpet texture
  ctx.save();
  ctx.globalAlpha = 0.05;
  for (let i = 0; i < 200; i++) {
    const rx = Math.random() * width;
    const ry = horizon + Math.random() * (height / 2);
    ctx.fillStyle = '#000000';
    ctx.fillRect(rx, ry, 1, 1);
  }
  ctx.restore();

  // Custom Walls
  ctx.fillStyle = isNight ? '#0f172a' : isEvening ? '#1e293b' : EAST_PLAYGROUND_SPECS.wallColor;
  // Left Wall
  ctx.fillRect(0, 0, width * 0.2, height);
  // Right Wall
  ctx.fillRect(width * 0.8, 0, width * 0.2, height);

  // Ceiling
  ctx.fillStyle = isNight ? '#111111' : isEvening ? '#333333' : '#f1f5f9';
  ctx.fillRect(0, 0, width, horizon * 0.4);

  ctx.restore();
}

export function getEastPlaygroundWallDescription(
  x: number,
  y: number,
  direction: Direction,
  _cstDate: Date
): string | null {
  if (direction === 'North' || y >= EAST_PLAYGROUND_SPECS.lengthFeet) {
    return 'The North wall of the white playground is bright and minimalist.';
  }
  if (direction === 'South' || y <= 0) {
    return 'The South wall has a simple white architectural finish.';
  }
  if (direction === 'East' || x >= EAST_PLAYGROUND_SPECS.widthFeet) {
    return 'The East wall is a solid white surface.';
  }
  if (direction === 'West' || x <= 0) {
    if (y >= MANOR_METRICS.playgroundDoorMinY && y <= MANOR_METRICS.playgroundDoorMaxY) {
      return 'You are facing the doorway back to the Foyer.';
    }
    return 'The West wall has the doorway leading back to the Foyer.';
  }
  return null;
}

export function getEastPlaygroundDoorwayTransition(
  x: number,
  y: number,
  direction: Direction,
  _doorwayStep: number,
  _gridSize: number
) {
  if (direction !== 'West') return null;

  const isAtDoorway = x <= 0 && y >= MANOR_METRICS.playgroundDoorMinY && y <= MANOR_METRICS.playgroundDoorMaxY;

  if (isAtDoorway) {
    return {
      nextArea: 'Foyer' as const,
      nextX: MANOR_METRICS.foyerWidthFeet,
      nextY: y,
      nextDoorwayStep: 0,
      message: 'You returned to the Foyer.'
    };
  }

  return null;
}

export function triggerEastPlaygroundSpatialAudio(
  _x: number,
  y: number,
  _direction: Direction,
  _gridSize: number,
  _cstDate: Date,
  audio: SoundManager
) {
  if (y === 200) {
    audio.speak('The white carpeted room has a clean, muted reverb.', 'EN_US');
  }
}

export const eastPlaygroundPlaceDefinition: PlaceDefinition = {
  id: 'East_White_Carpeted_Playground',
  name: EAST_PLAYGROUND_SPECS.roomName,
  floorLevel: 1,
  dimensionFeet: { width: EAST_PLAYGROUND_SPECS.widthFeet, length: EAST_PLAYGROUND_SPECS.lengthFeet },
  boundaries: {
    minX: 0,
    maxX: EAST_PLAYGROUND_SPECS.widthFeet,
    minY: 0,
    maxY: EAST_PLAYGROUND_SPECS.lengthFeet
  },
  renderEnvironment: (ctx, width, height, state, time, _cstDate) => {
    drawEastPlayground(ctx, width, height, state, time);
  },
  getWallDescription: getEastPlaygroundWallDescription,
  getDoorwayTransition: getEastPlaygroundDoorwayTransition,
  triggerSpatialAudio: triggerEastPlaygroundSpatialAudio
};

export default eastPlaygroundPlaceDefinition;
