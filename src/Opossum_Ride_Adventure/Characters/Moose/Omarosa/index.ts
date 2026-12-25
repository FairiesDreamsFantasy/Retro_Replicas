/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { OMAROSA_MOOSE } from "./profile";

export const OmarosaMooseCharacter = {
  profile: OMAROSA_MOOSE,
  draw3D: (ctx: CanvasRenderingContext2D, px: number, py: number, ow: number, oh: number) => {
    ctx.save();
    // She is a pure white cow moose (no antlers, isBull = false)
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 1.8;

    // Torso: single flat rectangular block (extreme Babylonian shortcut)
    ctx.fillRect(px - ow * 0.38, py - oh * 0.52, ow * 0.76, oh * 0.36);
    ctx.strokeRect(px - ow * 0.38, py - oh * 0.52, ow * 0.76, oh * 0.36);

    // Retro wireframe split crossing
    ctx.beginPath();
    ctx.moveTo(px - ow * 0.38, py - oh * 0.52);
    ctx.lineTo(px + ow * 0.38, py - oh * 0.16);
    ctx.stroke();

    // Neck: block
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(px + ow * 0.22, py - oh * 0.72, ow * 0.24, oh * 0.24);
    ctx.strokeRect(px + ow * 0.22, py - oh * 0.72, ow * 0.24, oh * 0.24);

    // Snout: block
    ctx.fillRect(px + ow * 0.42, py - oh * 0.65, ow * 0.15, oh * 0.15);
    ctx.strokeRect(px + ow * 0.42, py - oh * 0.65, ow * 0.15, oh * 0.15);

    // Visible nostrils: 2 small black circles
    ctx.fillStyle = "#000000";
    ctx.fillRect(px + ow * 0.51, py - oh * 0.61, 3, 3);
    ctx.fillRect(px + ow * 0.54, py - oh * 0.59, 3, 3);

    // Brown eyes
    ctx.fillStyle = "#78350f"; // Brown eyes
    ctx.fillRect(px + ow * 0.35, py - oh * 0.68, 4, 4);

    // Ears: 3% larger than normal, drawn as pointy boxes
    ctx.fillStyle = "#ef4444"; // Pink inside of ears
    ctx.fillRect(px + ow * 0.16, py - oh * 0.78, ow * 0.09, oh * 0.12);
    ctx.strokeStyle = "#ffffff";
    ctx.strokeRect(px + ow * 0.16, py - oh * 0.78, ow * 0.09, oh * 0.12);

    // Legs: Stick bones
    ctx.strokeStyle = "#111827";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(px - ow * 0.22, py - oh * 0.16);
    ctx.lineTo(px - ow * 0.22, py);
    ctx.moveTo(px + ow * 0.22, py - oh * 0.16);
    ctx.lineTo(px + ow * 0.22, py);
    ctx.stroke();

    // Pink feet/hoof blocks!
    ctx.fillStyle = "#ff85a2"; // pink hoofed feet
    ctx.fillRect(px - ow * 0.28, py - 3, 11, 3);
    ctx.fillRect(px + ow * 0.16, py - 3, 11, 3);

    // ATTIRE: Golden tiara with a circular purple gem at its center (7 inch diameter)
    ctx.fillStyle = "#fbbf24"; // yellow golden tiara shape
    ctx.beginPath();
    ctx.moveTo(px + ow * 0.22, py - oh * 0.73);
    ctx.lineTo(px + ow * 0.26, py - oh * 0.79);
    ctx.lineTo(px + ow * 0.30, py - oh * 0.75);
    ctx.lineTo(px + ow * 0.34, py - oh * 0.79);
    ctx.lineTo(px + ow * 0.38, py - oh * 0.73);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Purple gem (7 inch diameter)
    ctx.fillStyle = "#a855f7"; // purple gem
    ctx.beginPath();
    ctx.arc(px + ow * 0.30, py - oh * 0.75, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Gold earrings
    ctx.fillStyle = "#fbbf24"; // gold earrings
    ctx.beginPath();
    ctx.arc(px + ow * 0.14, py - oh * 0.69, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }
};
