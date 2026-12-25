export * from './General';
import { GameState } from '../../../Logic/GameLogic';
import { Direction } from '../../../../types';
import { SoundManager } from '../../../../Sound/SoundManager';
import { PlaceDefinition, MANOR_METRICS } from '../../General';
import { FOYER_SPECS, FOYER_RAINBOW_COLORS } from './General';
import { WEST_PLAYGROUND_SPECS } from '../West_Blue_Carpeted_Playground/General';
import { EAST_PLAYGROUND_SPECS } from '../East_White_Carpeted_Playground/General';
import { GARDEN_SPECS } from '../../Garden/General';

export function drawFoyer(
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

  // Floor (Pink and White Checked with depth attenuation)
  for (let z = 20; z > 0; z--) {
    const y1 = horizon + (1 / z) * 500;
    const y2 = horizon + (1 / (z - 1)) * 500;
    const h = y2 - y1;

    if (isNight) {
      ctx.fillStyle = z % 2 === 0 ? '#331122' : '#111111';
    } else if (isEvening) {
      ctx.fillStyle = z % 2 === 0 ? '#662244' : '#333333';
    } else {
      ctx.fillStyle = z % 2 === 0 ? '#ffdae9' : '#ffffff';
    }
    ctx.fillRect(0, y1, width, h);
  }

  // Walls with Rainbow Stripes and Fireproof Sheen
  ctx.save();
  ctx.globalAlpha = isNight ? 0.2 : isEvening ? 0.5 : 0.8;
  for (let i = 0; i < FOYER_RAINBOW_COLORS.length; i++) {
    const stripeWidth = (width * 0.2) / FOYER_RAINBOW_COLORS.length;

    // Left Wall
    ctx.fillStyle = FOYER_RAINBOW_COLORS[i];
    ctx.fillRect(i * stripeWidth, 0, stripeWidth, height);
    // Metallic fireproof sheen
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fillRect(i * stripeWidth, 0, stripeWidth / 2, height);

    // Right Wall
    ctx.fillStyle = FOYER_RAINBOW_COLORS[i];
    ctx.fillRect(width - (i + 1) * stripeWidth, 0, stripeWidth, height);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fillRect(width - (i + 1) * stripeWidth, 0, stripeWidth / 2, height);
  }
  ctx.restore();

  // Gentle Glow LED Lights in Glass Modules
  const lightCount = FOYER_SPECS.ledCount;
  for (let i = 0; i < lightCount; i++) {
    const lx = (i + 1) * (width / (lightCount + 1));
    const ly = horizon - 100;

    ctx.save();
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#ffffff';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    // Glass module (artistic architectural enclosure)
    ctx.strokeStyle = 'rgba(200, 200, 255, 0.5)';
    ctx.lineWidth = 2;
    ctx.strokeRect(lx - 15, ly - 30, 30, 60);
    ctx.fillRect(lx - 5, ly - 10, 10, 20); // LED emitter
    ctx.restore();
  }

  ctx.restore();
}

export function getFoyerWallDescription(
  x: number,
  y: number,
  direction: Direction,
  _cstDate: Date
): string | null {
  if (direction === 'North' || y > FOYER_SPECS.lengthFeet) {
    return 'You have reached the North wall. The sounds of the street are muffled by the thick stone.';
  }
  if (direction === 'South' || y < 0) {
    return 'You have reached the South wall. The wide rainbow glass doors are to your center.';
  }
  if (direction === 'East' || x > FOYER_SPECS.widthFeet) {
    if (y >= MANOR_METRICS.playgroundDoorMinY && y <= MANOR_METRICS.playgroundDoorMaxY) {
      return 'You are facing the door to the East White Carpeted Playground.';
    }
    return 'You have reached the East wall. A grand tapestry hangs here.';
  }
  if (direction === 'West' || x < 0) {
    if (y >= MANOR_METRICS.playgroundDoorMinY && y <= MANOR_METRICS.playgroundDoorMaxY) {
      return 'You are facing the door to the West Blue Carpeted Playground.';
    }
    return 'You have reached the West wall. A large mirror reflects the foyer.';
  }
  return null;
}

export function getFoyerDoorwayTransition(
  x: number,
  y: number,
  direction: Direction,
  doorwayStep: number,
  gridSize: number
) {
  if (direction === 'South') {
    const isAtGardenDoor = y <= 0 && x >= MANOR_METRICS.gardenDoorMinX && x <= MANOR_METRICS.gardenDoorMaxX;
    if (isAtGardenDoor) {
      return {
        nextArea: 'Garden' as const,
        nextY: GARDEN_SPECS.lengthFeet,
        nextDoorwayStep: 0,
        message: 'You entered the Garden of Peace.'
      };
    }
  }

  if (direction === 'West') {
    const isAtWestDoor = x <= 0 && y >= MANOR_METRICS.playgroundDoorMinY && y <= MANOR_METRICS.playgroundDoorMaxY;
    if (isAtWestDoor) {
      return {
        nextArea: 'West_Blue_Carpeted_Playground' as const,
        nextX: WEST_PLAYGROUND_SPECS.widthFeet,
        nextY: y,
        nextDoorwayStep: 0,
        message: 'You entered the West Blue Carpeted Playground.'
      };
    }
  }

  if (direction === 'East') {
    const isAtEastDoor = x >= FOYER_SPECS.widthFeet && y >= MANOR_METRICS.playgroundDoorMinY && y <= MANOR_METRICS.playgroundDoorMaxY;
    if (isAtEastDoor) {
      return {
        nextArea: 'East_White_Carpeted_Playground' as const,
        nextX: 0,
        nextY: y,
        nextDoorwayStep: 0,
        message: 'You entered the East White Carpeted Playground.'
      };
    }
  }

  return null;
}

export function triggerFoyerSpatialAudio(
  _x: number,
  y: number,
  direction: Direction,
  gridSize: number,
  _cstDate: Date,
  audio: SoundManager
) {
  if (y === Math.floor(FOYER_SPECS.lengthFeet * 0.8) && direction === 'North') {
    audio.speak('The street sounds grow louder to the North.', 'EN_US');
  }
  if (y === Math.floor(FOYER_SPECS.lengthFeet * 0.2) && direction === 'South') {
    audio.speak('The wind chimes from the garden are clearer now.', 'EN_US');
  }
}

export const foyerPlaceDefinition: PlaceDefinition = {
  id: 'Foyer',
  name: FOYER_SPECS.roomName,
  floorLevel: 1,
  dimensionFeet: { width: FOYER_SPECS.widthFeet, length: FOYER_SPECS.lengthFeet },
  boundaries: {
    minX: 0,
    maxX: FOYER_SPECS.widthFeet,
    minY: 0,
    maxY: FOYER_SPECS.lengthFeet
  },
  renderEnvironment: (ctx, width, height, state, time, _cstDate) => {
    drawFoyer(ctx, width, height, state, time);
  },
  getWallDescription: getFoyerWallDescription,
  getDoorwayTransition: getFoyerDoorwayTransition,
  triggerSpatialAudio: triggerFoyerSpatialAudio
};
