export * from './General';
import { GameState } from '../../Logic/GameLogic';
import { Direction } from '../../../types';
import { SoundManager } from '../../../Sound/SoundManager';
import { PlaceDefinition, MANOR_METRICS } from '../General';
import { GARDEN_SPECS } from './General';
import { drawTable, drawBench, drawFence } from '../../Objects/GardenObjects';

export function drawGarden(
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
  // Grass terrain with lighting response
  ctx.fillStyle = isNight ? '#051005' : isEvening ? '#1a331a' : '#2d5a2d';
  ctx.fillRect(0, horizon, width, height - horizon);

  // Atmospheric Sky
  if (isNight) {
    ctx.fillStyle = '#020202';
  } else if (isEvening) {
    ctx.fillStyle = '#2c1635';
  } else {
    ctx.fillStyle = '#87ceeb';
  }
  ctx.fillRect(0, 0, width, horizon);

  // Draw Fences (4-foot enclosure)
  drawFence(ctx, horizon + 100, 80, width, isNight);

  // Draw Static Garden Artifacts
  drawBench(ctx, width * GARDEN_SPECS.benchPosition.xRatio, horizon + GARDEN_SPECS.benchPosition.yOffset, 1.0);
  drawTable(ctx, width * GARDEN_SPECS.tablePosition.xRatio, horizon + GARDEN_SPECS.tablePosition.yOffset, 0.8);

  ctx.restore();
}

export function drawWindowViews(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: GameState,
  _time: number,
  cstDate: Date
) {
  const day = cstDate.getDay(); // 0=Sun, 1=Mon, ...
  const hour = cstDate.getHours();
  const min = cstDate.getMinutes();
  const timeVal = hour + min / 60;

  // West View Events
  if (state.direction === 'West') {
    // Draw 3-floor house in distance
    ctx.fillStyle = '#8b4513';
    ctx.fillRect(width * 0.1, height * 0.2, 100, 150);

    // White rabbit tea (Tue 15:00-16:30)
    if (day === 2 && timeVal >= 15 && timeVal <= 16.5) {
      ctx.fillStyle = '#ffffff';
      ctx.fillText('🐇☕', width * 0.15, height * 0.3);
    }
    // Opossum recycling (Fri 17:00)
    if (day === 5 && hour === 17) {
      ctx.fillText('🐀♻️', width * 0.15, height * 0.4);
    }
    // Pink fox cleaning (Daily 07:00)
    if (hour === 7) {
      ctx.fillText('🦊🧹', width * 0.15, height * 0.5);
    }
    // Yellow upright poodle (Mon borrow, Fri return)
    if (day === 1 || day === 5) {
      ctx.fillText('🐩📚', width * 0.2, height * 0.35);
    }
  }

  // East View Events
  if (state.direction === 'East') {
    // Rastafarian Girl on Fox (Fri 14:00)
    if (day === 5 && hour === 14) {
      ctx.fillText('👧🦊', width * 0.8, height * 0.4);
    }
    // Gray jack opossum trash (Daily 10:00)
    if (hour === 10) {
      ctx.fillText('🐀🗑️', width * 0.8, height * 0.5);
    }
  }
}

export function getGardenWallDescription(
  _x: number,
  _y: number,
  direction: Direction,
  cstDate: Date
): string | null {
  if (direction === 'South') {
    return 'The 40-foot barrier stops you. Below, you can hear the sound of railway tracks.';
  }
  if (direction === 'North') {
    return 'You have reached the North boundary of the garden, near the foyer entrance. The house wall is here.';
  }
  if (direction === 'East') {
    let wallDesc = 'You have reached the East garden wall. A 4-foot fence is here. A berry bush sits next to a table. You see a yellow goat munching on invasive plants near the fence.';
    return wallDesc;
  }
  if (direction === 'West') {
    const hour = cstDate.getHours();
    const min = cstDate.getMinutes();
    const timeVal = hour + min / 60;
    let wallDesc = 'You have reached the West garden wall. A 4-foot fence is here. A bench sits next to the fence, and you can hear bushes in the wind.';
    if (timeVal >= 18 && timeVal <= 22) {
      wallDesc += ' You see a girl riding an opossum through the bushes.';
    } else if (timeVal >= 7 && timeVal <= 11.5) {
      wallDesc += ' You see a girl riding a white rabbit along the fence.';
    } else if (timeVal >= 13 && timeVal <= 14.5) {
      wallDesc += " You see a girl having a tea party with a golden lion wearing a king's crown, green shorts, and a red shirt.";
    } else if (timeVal > 14.5 && timeVal < 18) {
      wallDesc += ' The door of the house nearby is shut tight.';
    }
    return wallDesc;
  }
  return null;
}

export function getGardenDoorwayTransition(
  x: number,
  y: number,
  direction: Direction,
  doorwayStep: number,
  gridSize: number
) {
  if (direction !== 'North') return null;

  const isAtGardenExit = y >= GARDEN_SPECS.lengthFeet && x >= MANOR_METRICS.gardenDoorMinX && x <= MANOR_METRICS.gardenDoorMaxX;

  if (isAtGardenExit) {
    return {
      nextArea: 'Foyer' as const,
      nextY: 0,
      nextDoorwayStep: 0,
      message: 'You are back in the massive foyer.'
    };
  }

  return null;
}

export function triggerGardenSpatialAudio(
  x: number,
  y: number,
  direction: Direction,
  gridSize: number,
  cstDate: Date,
  audio: SoundManager
) {
  if (direction === 'West' && x < Math.floor(GARDEN_SPECS.widthFeet * 0.2)) {
    audio.playWindInBushes(-1, 0, 0);
  }
  if (direction === 'East' && x > Math.floor(GARDEN_SPECS.widthFeet * 0.8)) {
    audio.playGoatMunch(1, 0, 0);
  }
  if (direction === 'South' && y < Math.floor(GARDEN_SPECS.lengthFeet * 0.2)) {
    const hour = cstDate.getHours();
    if ((hour >= 18 || hour < 6) && Math.random() < 0.05) {
      audio.playSubwayPass(0, 0, 1);
    }
  }
}

export const gardenPlaceDefinition: PlaceDefinition = {
  id: 'Garden',
  name: GARDEN_SPECS.zoneName,
  floorLevel: 0,
  dimensionFeet: { width: GARDEN_SPECS.widthFeet, length: GARDEN_SPECS.lengthFeet },
  boundaries: {
    minX: 0,
    maxX: GARDEN_SPECS.widthFeet,
    minY: 0,
    maxY: GARDEN_SPECS.lengthFeet
  },
  renderEnvironment: (ctx, width, height, state, time, cstDate) => {
    drawGarden(ctx, width, height, state, time);
    drawWindowViews(ctx, width, height, state, time, cstDate);
  },
  getWallDescription: getGardenWallDescription,
  getDoorwayTransition: getGardenDoorwayTransition,
  triggerSpatialAudio: triggerGardenSpatialAudio
};
