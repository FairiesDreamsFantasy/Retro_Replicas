/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { REBECCA_COLORS } from "../Color_Palette";

/**
 * Draws Rebecca's vector polygon wireframe on Canvas
 */
export function drawRebeccaPolygons(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  ow: number,
  oh: number
) {
  ctx.strokeStyle = REBECCA_COLORS.wireframe;
  ctx.lineWidth = 1;
  ctx.strokeRect(px - ow / 2, py - oh, ow, oh);
  
  ctx.beginPath();
  ctx.moveTo(px - ow / 2, py - oh);
  ctx.lineTo(px + ow / 2, py);
  ctx.stroke();
}
