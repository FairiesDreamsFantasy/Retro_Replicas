/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { REBECCA_COLORS } from "../Color_Palette";

/**
 * 3-D Perspective Rendering for Rebecca Moose.
 */
export function drawRebecca3D(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  ow: number,
  oh: number,
  isBull: boolean
) {
  // Torso
  ctx.fillStyle = REBECCA_COLORS.primary;
  ctx.strokeStyle = "#1c0700";
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.moveTo(px - ow * 0.45, py - oh * 0.35);
  ctx.lineTo(px - ow * 0.2, py - oh * 0.58);
  ctx.lineTo(px + ow * 0.2, py - oh * 0.58);
  ctx.lineTo(px + ow * 0.45, py - oh * 0.4);
  ctx.lineTo(px + ow * 0.3, py - oh * 0.12);
  ctx.lineTo(px - ow * 0.3, py - oh * 0.12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Highlights
  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  ctx.beginPath();
  ctx.moveTo(px - ow * 0.2, py - oh * 0.58);
  ctx.lineTo(px, py - oh * 0.35);
  ctx.lineTo(px - ow * 0.3, py - oh * 0.12);
  ctx.closePath();
  ctx.fill();

  // Legs
  ctx.fillStyle = REBECCA_COLORS.secondary;
  const lw = Math.max(3, ow * 0.09);
  ctx.fillRect(px - ow * 0.25 - lw/2, py - oh * 0.2, lw, oh * 0.2);
  ctx.strokeRect(px - ow * 0.25 - lw/2, py - oh * 0.2, lw, oh * 0.2);
  ctx.fillRect(px + ow * 0.22 - lw/2, py - oh * 0.2, lw, oh * 0.2);
  ctx.strokeRect(px + ow * 0.22 - lw/2, py - oh * 0.2, lw, oh * 0.2);

  // Hooves
  ctx.fillStyle = REBECCA_COLORS.hooves;
  ctx.fillRect(px - ow * 0.25 - lw/2 - 1, py, lw + 2, 3);
  ctx.fillRect(px + ow * 0.22 - lw/2 - 1, py, lw + 2, 3);

  // Neck and snout
  ctx.fillStyle = REBECCA_COLORS.accent;
  ctx.beginPath();
  ctx.moveTo(px + ow * 0.15, py - oh * 0.52);
  ctx.lineTo(px + ow * 0.3, py - oh * 0.78);
  ctx.lineTo(px + ow * 0.55, py - oh * 0.78);
  ctx.lineTo(px + ow * 0.5, py - oh * 0.44);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Eye
  ctx.fillStyle = REBECCA_COLORS.eyes;
  ctx.fillRect(px + ow * 0.38, py - oh * 0.72, 3, 3);

  if (isBull) {
    ctx.strokeStyle = REBECCA_COLORS.antlers;
    ctx.lineWidth = Math.max(1.5, ow * 0.035);
    ctx.beginPath();
    ctx.moveTo(px + ow * 0.28, py - oh * 0.75);
    ctx.lineTo(px + ow * 0.12, py - oh * 0.88);
    ctx.stroke();
  }
}
