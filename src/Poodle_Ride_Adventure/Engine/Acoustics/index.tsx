/**
 * Poodle Ride Adventure - Ultra-Precise Acoustics & Sabine Reverberation Engine
 * Calculates room volumes, surface areas, average absorption, and Sabine RT60 values.
 */

export interface AcousticMaterial {
  name: string;
  absorptionCoefficient: number; // α (dimensionless, between 0 and 1)
}

export const ACOUSTIC_MATERIALS: Record<string, AcousticMaterial> = {
  polishedMarble: { name: 'Polished Marble', absorptionCoefficient: 0.015 },
  hardwood: { name: 'Hardwood Flooring', absorptionCoefficient: 0.15 },
  thickCarpet: { name: 'Thick Carpet on Padding', absorptionCoefficient: 0.60 },
  plasterOnBrick: { name: 'Plaster on Brick Walls', absorptionCoefficient: 0.03 },
  acousticPanels: { name: 'Acoustic Wall Panels', absorptionCoefficient: 0.85 },
  glassWindow: { name: 'Double-Paned Glass', absorptionCoefficient: 0.07 },
  woodCeiling: { name: 'Cedar Ceiling Planks', absorptionCoefficient: 0.10 },
  openSky: { name: 'Free Space / Outdoors', absorptionCoefficient: 1.00 }
};

export interface RoomGeometricalSpecs {
  widthFeet: number;
  lengthFeet: number;
  heightFeet: number;
  floorMaterial: AcousticMaterial;
  wallMaterial: AcousticMaterial;
  ceilingMaterial: AcousticMaterial;
}

export const ROOMS_ACOUSTIC_PROFILES: Record<string, RoomGeometricalSpecs> = {
  Foyer: {
    widthFeet: 400,
    lengthFeet: 1200,
    heightFeet: 30,
    floorMaterial: ACOUSTIC_MATERIALS.polishedMarble,
    wallMaterial: ACOUSTIC_MATERIALS.plasterOnBrick,
    ceilingMaterial: ACOUSTIC_MATERIALS.woodCeiling
  },
  West_Blue_Carpeted_Playground: {
    widthFeet: 400,
    lengthFeet: 400,
    heightFeet: 15,
    floorMaterial: ACOUSTIC_MATERIALS.thickCarpet,
    wallMaterial: ACOUSTIC_MATERIALS.acousticPanels,
    ceilingMaterial: ACOUSTIC_MATERIALS.plasterOnBrick
  },
  East_White_Carpeted_Playground: {
    widthFeet: 400,
    lengthFeet: 400,
    heightFeet: 15,
    floorMaterial: ACOUSTIC_MATERIALS.thickCarpet,
    wallMaterial: ACOUSTIC_MATERIALS.acousticPanels,
    ceilingMaterial: ACOUSTIC_MATERIALS.plasterOnBrick
  },
  Garden: {
    widthFeet: 1200,
    lengthFeet: 400,
    heightFeet: 100, // Simulated ceiling for acoustic boundaries
    floorMaterial: ACOUSTIC_MATERIALS.openSky, // Grass has high absorption
    wallMaterial: ACOUSTIC_MATERIALS.openSky,
    ceilingMaterial: ACOUSTIC_MATERIALS.openSky
  }
};

/**
 * Calculates the total volume of a room in cubic feet.
 */
export function calculateRoomVolume(room: RoomGeometricalSpecs): number {
  return room.widthFeet * room.lengthFeet * room.heightFeet;
}

/**
 * Calculates the total surface area of a room in square feet.
 */
export function calculateRoomSurfaceArea(room: RoomGeometricalSpecs): {
  floor: number;
  ceiling: number;
  walls: number;
  total: number;
} {
  const floor = room.widthFeet * room.lengthFeet;
  const ceiling = floor;
  const walls = 2 * room.widthFeet * room.heightFeet + 2 * room.lengthFeet * room.heightFeet;
  return {
    floor,
    ceiling,
    walls,
    total: floor + ceiling + walls
  };
}

/**
 * Calculates the Sabine RT60 (reverberation time) in seconds using the Sabine formula:
 * RT60 = (0.049 * V) / A
 * Where V is volume in cubic feet, and A is total absorption in Sabins:
 * A = sum(S_i * α_i)
 */
export function calculateSabineRT60(room: RoomGeometricalSpecs): number {
  const V = calculateRoomVolume(room);
  const areas = calculateRoomSurfaceArea(room);

  const floorAbsorption = areas.floor * room.floorMaterial.absorptionCoefficient;
  const ceilingAbsorption = areas.ceiling * room.ceilingMaterial.absorptionCoefficient;
  const wallAbsorption = areas.walls * room.wallMaterial.absorptionCoefficient;

  const totalAbsorptionSabins = floorAbsorption + ceilingAbsorption + wallAbsorption;

  if (totalAbsorptionSabins === 0) return 99.9; // Infinite reverb limit
  return (0.049 * V) / totalAbsorptionSabins;
}
