import { GameState, Direction } from '../../types';
import { isGirlAt } from './BlockLogic';

export const checkProximitySound = (prev: GameState): boolean => {
  // Check all girl positions
  const girlPositions = [
    { x: 5, y: 3 },
    { x: 7, y: 3 },
    { x: 5, y: 9 },
    { x: 7, y: 9 },
    { x: 13, y: 9 },
    { x: 4, y: 9 },
    { x: 12, y: 7 }
  ];

  return girlPositions.some(p => {
    const dist = Math.sqrt(Math.pow(prev.gridX - p.x, 2) + Math.pow(prev.gridY - p.y, 2));
    return dist < 1.5;
  });
};

export const checkAlignmentNotification = (
  gridX: number, 
  gridY: number, 
  direction: Direction, 
  area: 'Staging Garden' | 'Porch' | 'Ramp' | 'Zion Garden'
): string | null => {
  // Staging Garden girl positions
  const stagingGirlPositions = [
    { x: 5, y: 3 },
    { x: 7, y: 3 },
    { x: 5, y: 9 },
    { x: 7, y: 9 },
    { x: 13, y: 9 },
    { x: 4, y: 9 },
    { x: 12, y: 7 }
  ];

  // Porch girl position
  const porchGirlPositions = [
    { x: 5, y: 3 } // Girl is at (5, 3) in Porch
  ];

  const girlPositions = area === 'Porch' ? porchGirlPositions : stagingGirlPositions;

  const isAligned = girlPositions.some(p => {
    // Simple absolute alignment: same row or column depending on direction
    if (direction === 'North' || direction === 'South') {
      return gridX === p.x;
    } else {
      return gridY === p.y;
    }
  });

  if (isAligned) {
    return "You riding a white rabbit, and a girl riding an opossum are both aligned.";
  }

  return null;
};

export const checkTurningTrigger = (
  gridX: number, 
  gridY: number, 
  direction: Direction, 
  area: 'Staging Garden' | 'Porch' | 'Ramp' | 'Zion Garden',
  turnDir: 'left' | 'right'
): string | null => {
  // Staging Garden: 9x3 West is (13, 9)
  if (area === 'Staging Garden' && gridX === 13 && gridY === 9 && direction === 'West') {
    return "Do you want to ride an opossum?";
  }

  // Porch: 3x9 West to 9x7 South (Left Turn)
  // (5, 3) in Porch
  if (area === 'Porch' && gridX === 5 && gridY === 3 && direction === 'South' && turnDir === 'left') {
    return "Do you want to ride an opossum?";
  }
  
  return null;
};
