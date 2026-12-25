/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { REBECCA_COLORS } from "../Color_Palette";

/**
 * Standard 2-D rendering for Rebecca Moose.
 */
export function drawRebecca2D(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  ow: number,
  oh: number
) {
  ctx.fillStyle = REBECCA_COLORS.primary;
  ctx.beginPath();
  ctx.ellipse(px, py - oh/2, ow/2, oh/2, 0, 0, Math.PI * 2);
  ctx.fill();
}
