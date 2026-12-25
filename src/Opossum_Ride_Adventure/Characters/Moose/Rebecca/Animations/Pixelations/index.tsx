/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Retro pixelation settings for Rebecca Moose.
 */
export function getRebeccaPixelationSettings(pixelSize: number) {
  return {
    characterId: "rebecca",
    retroScaleMultiplier: pixelSize > 4 ? 0.9 : 1.0,
    ditherIntensity: pixelSize > 2 ? 0.3 : 0.0,
  };
}
