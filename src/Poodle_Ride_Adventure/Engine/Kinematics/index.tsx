/**
 * Poodle Ride Adventure - Ultra-Precise Biomechanical Kinematics Engine
 * Implements Newtonian physics calculations for the poodle's movement, jumping, and metabolic work rate.
 */

export interface PoodleBiometricSpecs {
  massKg: number;              // Standard adult standard poodle mass (approx 24kg)
  restingHeartRateBpm: number;  // Resting heart rate in BPM
  strideLengthFeet: number;     // Physical distance covered in one single trot stride
  aerobicEfficiency: number;   // Metabolic efficiency factor (typically around 0.22)
}

export const POODLE_BIOMETRICS: PoodleBiometricSpecs = {
  massKg: 24.5,
  restingHeartRateBpm: 80,
  strideLengthFeet: 2.0, // Stride constant used in physics
  aerobicEfficiency: 0.22
};

const GRAVITY_MPS2 = 9.80665; // Standard gravity in meters/second^2

/**
 * Converts feet per second to meters per second.
 */
export function fpsToMps(fps: number): number {
  return fps * 0.3048;
}

/**
 * Calculates Newtonian kinetic energy (Ek = 0.5 * m * v^2) in Joules.
 */
export function calculateKineticEnergy(velocityFps: number, massKg: number = POODLE_BIOMETRICS.massKg): number {
  const vMps = fpsToMps(velocityFps);
  return 0.5 * massKg * vMps * vMps;
}

/**
 * Calculates gravitational potential energy (Ep = m * g * h) in Joules at the peak of a jump.
 */
export function calculatePotentialEnergy(jumpHeightFeet: number, massKg: number = POODLE_BIOMETRICS.massKg): number {
  const hMeters = jumpHeightFeet * 0.3048;
  return massKg * GRAVITY_MPS2 * hMeters;
}

/**
 * Calculates the metabolic cost of a single stride (in Joules) based on canine locomotion metrics.
 * Active transport cost of running for dogs is roughly 0.47 * (mass)^(-0.16) mL O2 per gram per km.
 */
export function calculateMetabolicStrideCost(massKg: number = POODLE_BIOMETRICS.massKg): number {
  // Transport cost in mL O2 / g / km
  const transportCostMlLPerGPerKm = 0.47 * Math.pow(massKg * 1000, -0.16);
  // Total O2 per km (mL)
  const totalO2PerKm = transportCostMlLPerGPerKm * (massKg * 1000);
  // Total O2 per meter (mL)
  const totalO2PerMeter = totalO2PerKm / 1000;
  
  // Stride length in meters
  const strideMeters = POODLE_BIOMETRICS.strideLengthFeet * 0.3048;
  const o2PerStrideMl = totalO2PerMeter * strideMeters;
  
  // 1 mL of O2 is equivalent to approximately 20.1 Joules of metabolic energy
  return o2PerStrideMl * 20.1;
}

/**
 * Calculates dynamic heart rate (BPM) based on metabolic output.
 */
export function calculateActiveHeartRate(velocityFps: number, baseHr: number = POODLE_BIOMETRICS.restingHeartRateBpm): number {
  const speedRatio = Math.min(1.0, fpsToMps(velocityFps) / 5.0); // Trotting max speed scaling
  const hrIncrease = 100 * speedRatio; // Standard cardiac output ramp under strain
  return Math.round(baseHr + hrIncrease);
}
