import { GameState, Direction } from '../../types';

export const isGirlAt = (nx: number, ny: number, area: string, hasSharedRabbit: boolean): boolean => {
  if (hasSharedRabbit) return false; // Girl leaves the porch
  
  if (area === 'Porch') {
    return nx === 5 && ny === 3;
  }
  
  const positions = [
    { x: 5, y: 3 },
    { x: 7, y: 9 },
    { x: 13, y: 9 },
    { x: 5, y: 9 },
    { x: 7, y: 3 }, // 3x9 West
    { x: 4, y: 9 }, // 7x4 East
    { x: 12, y: 7 } // 7x4 West
  ];
  return positions.some(p => p.x === nx && p.y === ny);
};

export const handleBlockingNotification = (
  prev: GameState, 
  display: { x: number, y: number }, 
  direction: Direction,
  nextGridX: number,
  nextGridY: number
): string | null => {
  // Check if the next grid position is occupied by a girl
  if (isGirlAt(nextGridX, nextGridY, prev.area, prev.hasSharedRabbit)) {
    // In the garden, we allow entering the square to reach interaction points
    if (prev.area === 'Staging Garden') {
      return null;
    }

    // Porch still blocks
    if (prev.area === 'Porch') {
      return "An opossum is facing you, and you can see a girl hang on tight to her opossum.";
    }
  }

  return null;
};
