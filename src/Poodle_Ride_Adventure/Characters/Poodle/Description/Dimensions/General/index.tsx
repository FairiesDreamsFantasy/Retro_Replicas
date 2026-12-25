export interface PoodleDimensionsInfo {
  shoulderHeightFt: number;
  legThickeningPercent: number;
  tailBallTipEnlargementPercent: number;
  tailAngleDegrees: number;
  headPerchRatio: number;
  skinToneRefinement: string;
}

export const POODLE_DIMENSIONS: PoodleDimensionsInfo = {
  shoulderHeightFt: 4.8,
  legThickeningPercent: 3,
  tailBallTipEnlargementPercent: 5,
  tailAngleDegrees: 45,
  headPerchRatio: 1.0,
  skinToneRefinement: 'Refined Peach with subtle specular shine'
};
