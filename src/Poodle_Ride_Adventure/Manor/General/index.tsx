import { GameState } from '../../Logic/GameLogic';
import { Direction } from '../../../types';
import { SoundManager } from '../../../Sound/SoundManager';

export interface PlaceBoundary {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

export interface PlaceDoorwayTransition {
  nextArea: 'Foyer' | 'Garden' | 'Porch' | 'West_Blue_Carpeted_Playground' | 'East_White_Carpeted_Playground';
  nextX?: number;
  nextY?: number;
  nextDoorwayStep: number;
  message: string;
}

export interface PlaceDefinition {
  id: 'Foyer' | 'Garden' | 'Porch' | 'West_Blue_Carpeted_Playground' | 'East_White_Carpeted_Playground';
  name: string;
  floorLevel: number;
  dimensionFeet: { width: number; length: number };
  boundaries: PlaceBoundary;
  renderEnvironment: (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    state: GameState,
    time: number,
    cstDate: Date
  ) => void;
  getWallDescription: (
    x: number,
    y: number,
    direction: Direction,
    cstDate: Date
  ) => string | null;
  getDoorwayTransition: (
    x: number,
    y: number,
    direction: Direction,
    doorwayStep: number,
    gridSize: number
  ) => PlaceDoorwayTransition | null;
  triggerSpatialAudio: (
    x: number,
    y: number,
    direction: Direction,
    gridSize: number,
    cstDate: Date,
    audio: SoundManager
  ) => void;
}

export const MANOR_METRICS = {
  gridSize: 400,
  foyerWidthFeet: 400,
  foyerLengthFeet: 1200,
  foyerSizeFeet: 400,
  gardenWidthFeet: 1200,
  gardenLengthFeet: 400,
  gardenSizeFeet: 1200,
  playgroundWidthFeet: 400,
  playgroundLengthFeet: 400,
  playgroundSizeFeet: 400,
  doorwayStepsRequired: 3,
  doorWidthFeet: 20,
  doorHeightFeet: 20,
  singleDoorWidthFeet: 10,
  gardenDoorMinX: 190,
  gardenDoorMaxX: 210,
  playgroundDoorMinY: 190,
  playgroundDoorMaxY: 210,
  barrierHeightFeet: 40,
  fenceHeightFeet: 4,
};
