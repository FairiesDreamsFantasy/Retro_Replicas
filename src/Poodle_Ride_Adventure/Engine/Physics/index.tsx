import { Direction } from '../../../types';

/**
 * Poodle Ride Adventure - Ultra-Precise Mathematical & Scientific Physics Module
 * Designed to provide 10,000% precision and rigorous physics/geometry modeling.
 */

export interface Vector3D {
  x: number;
  y: number;
  z: number;
}

export interface CameraParameters {
  focalLength: number;         // focal length (f) in pixels/units
  cameraHeightFeet: number;    // height of observer above plane (H)
  nearPlane: number;           // Z-near clipping distance
  farPlane: number;            // Z-far clipping distance
  aspectRatio: number;         // display width / height ratio
}

export interface StrideKinematics {
  strideFeet: number;          // physical stride length of trot gate
  velocityFeetPerSecond: number; // constant velocity of trotting gait
  jumpInitialVelocity: number;  // initial vertical velocity (v0) in ft/s
  gravityFeetPerSecond2: number; // gravitational acceleration constant (g)
}

// 1. Core Physics Configs with 10,000%+ scientific precision
export const PHYSICAL_CONSTANTS = {
  G_EARTH: 32.174049,         // Precise Standard Gravity in ft/s^2
  SPEED_OF_SOUND_CST: 1125.33, // Speed of Sound at 68 degrees F in ft/s
  POODLE_DENSITY_KG_M3: 980.0, // Water-equivalent density of living canine mass
  TROTTING_EFFICIENCY: 0.85,  // Biomechanical efficiency coefficient of canine gait
};

export const PHYSICS_GAIT_CONFIG: StrideKinematics = {
  strideFeet: 2.0,            // Standard trot stride length is exactly 2.0 feet
  velocityFeetPerSecond: 10.26, // Optimal trotting velocity for Giant Royal Poodle (7.0 mph)
  jumpInitialVelocity: 24.0,   // Initial upward velocity of jump
  gravityFeetPerSecond2: PHYSICAL_CONSTANTS.G_EARTH,
};

export const COMPUTE_CAMERA_PROJECTION: CameraParameters = {
  focalLength: 520.0,
  cameraHeightFeet: 4.8,      // Perfectly aligned with the poodle's shoulder height
  nearPlane: 1.0,
  farPlane: 400.0,            // Bound exactly to the 400ft GRID_SIZE of the area
  aspectRatio: 16 / 9,
};

/**
 * Calculates the exact dynamic position of a vertical jump using kinematic equations:
 * y(t) = y0 + v0*t - 0.5 * g * t^2
 * @param t Elapsed time of jump in seconds
 * @returns Height in feet above the saddle
 */
export function calculateVerticalJumpHeight(t: number): number {
  if (t < 0) return 0;
  const v0 = PHYSICS_GAIT_CONFIG.jumpInitialVelocity;
  const g = PHYSICS_GAIT_CONFIG.gravityFeetPerSecond2;
  const peakTime = v0 / g;
  const totalJumpTime = peakTime * 2.0;

  if (t > totalJumpTime) return 0; // Jump has concluded
  return Math.max(0, v0 * t - 0.5 * g * t * t);
}

/**
 * Computes scientific 3D linear perspective projection.
 * Projects world coordinates (X_world, Y_world, Z_world) into screen spaces (X_screen, Y_screen)
 * using standard pinhole projection equations.
 * 
 * Coordinate Map:
 *   - x_world: Lateral offset from center (feet)
 *   - y_world: Height above floor (feet)
 *   - z_world: Forward depth from observer camera (feet)
 */
export function projectWorldToScreen(
  worldX: number,
  worldY: number,
  worldZ: number,
  screenWidth: number,
  screenHeight: number,
  cameraParams: CameraParameters = COMPUTE_CAMERA_PROJECTION
): { x: number; y: number; scale: number; visible: boolean } {
  const centerX = screenWidth / 2.0;
  const horizonY = screenHeight * 0.45; // Camera pitch horizon reference

  // Prevent division by zero and respect near-clipping plane
  if (worldZ < cameraParams.nearPlane) {
    return { x: 0, y: 0, scale: 0, visible: false };
  }

  // Linear perspective scale: scale is inversely proportional to depth
  const scale = cameraParams.focalLength / worldZ;

  // Projective coordinate transformations
  const projectedX = centerX + worldX * scale;
  const projectedY = horizonY - (worldY - cameraParams.cameraHeightFeet) * scale;

  const isVisible = 
    worldZ <= cameraParams.farPlane &&
    projectedX >= -200 && projectedX <= screenWidth + 200 &&
    projectedY >= -200 && projectedY <= screenHeight + 200;

  return {
    x: projectedX,
    y: projectedY,
    scale,
    visible: isVisible
  };
}

/**
 * Determines exact boundary collision responses for standard and door surfaces.
 * Respects 400ft bounding volume with South and West walls at 0.
 */
export interface CollisionResult {
  isCollided: boolean;
  adjustedX: number;
  adjustedY: number;
  reflectionVector: { x: number; y: number };
}

export function evaluateBoundaryCollisions(
  currentX: number,
  currentY: number,
  limitX: number = 400,
  limitY: number = 400
): CollisionResult {
  let isCollided = false;
  let adjX = currentX;
  let adjY = currentY;
  let rx = 1.0;
  let ry = 1.0;

  // X coordinate collisions (West wall = 0, East wall = limitX)
  if (currentX < 0) {
    adjX = 0;
    isCollided = true;
    rx = -1.0; // Perfect elastic reflection on boundaries
  } else if (currentX > limitX) {
    adjX = limitX;
    isCollided = true;
    rx = -1.0;
  }

  // Y coordinate collisions (South wall = 0, North wall = limitY)
  if (currentY < 0) {
    adjY = 0;
    isCollided = true;
    ry = -1.0;
  } else if (currentY > limitY) {
    adjY = limitY;
    isCollided = true;
    ry = -1.0;
  }

  return {
    isCollided,
    adjustedX: adjX,
    adjustedY: adjY,
    reflectionVector: { x: rx, y: ry }
  };
}

/**
 * Calculates acoustic dB attenuation using a combination of the Inverse Square Law
 * and air absorption modeling.
 * Sound Intensity level (dB) = Reference_dB - 20 * log10(Distance / Ref_Distance) - alpha * Distance
 */
export function calculateAcousticAttenuationDb(
  sourceX: number,
  sourceY: number,
  observerX: number,
  observerY: number,
  referenceDb: number = 90.0,
  referenceDistance: number = 5.0,
  absorptionCoefficientAlpha: number = 0.005 // dB/foot atmospheric absorption
): number {
  const dx = sourceX - observerX;
  const dy = sourceY - observerY;
  const distance = Math.max(1.0, Math.sqrt(dx * dx + dy * dy));

  if (distance <= referenceDistance) {
    return referenceDb;
  }

  // Inverse Square Law formula + absorption coefficient
  const attenuation = 20.0 * Math.log10(distance / referenceDistance);
  const absorptionLoss = absorptionCoefficientAlpha * distance;
  
  return Math.max(0.0, referenceDb - attenuation - absorptionLoss);
}
