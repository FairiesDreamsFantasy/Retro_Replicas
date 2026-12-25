/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ETHAN_MOOSE } from "./profile";

export const EthanMooseCharacter = {
  profile: ETHAN_MOOSE,
  draw3D: (ctx: CanvasRenderingContext2D, px: number, py: number, ow: number, oh: number) => {
    ctx.save();
    // Ethan is a cream-colored bull moose with a heavy build
    ctx.fillStyle = "#fef3c7"; // Cream
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 2.0; // thicker lines for heavy build

    // Heavy Torso: wider block than normal (extreme Babylonian shortcut)
    const heavyW = ow * 0.84;
    const heavyH = oh * 0.40;
    ctx.fillRect(px - heavyW * 0.5, py - oh * 0.55, heavyW, heavyH);
    ctx.strokeRect(px - heavyW * 0.5, py - oh * 0.55, heavyW, heavyH);

    // Retro wireframe split crossing
    ctx.beginPath();
    ctx.moveTo(px - heavyW * 0.5, py - oh * 0.55);
    ctx.lineTo(px + heavyW * 0.5, py - oh * 0.15);
    ctx.stroke();

    // Heavy Neck: block
    ctx.fillStyle = "#fef3c7";
    ctx.fillRect(px + ow * 0.22, py - oh * 0.75, ow * 0.26, oh * 0.26);
    ctx.strokeRect(px + ow * 0.22, py - oh * 0.75, ow * 0.26, oh * 0.26);

    // Snout: block
    ctx.fillRect(px + ow * 0.44, py - oh * 0.68, ow * 0.16, oh * 0.16);
    ctx.strokeRect(px + ow * 0.44, py - oh * 0.68, ow * 0.16, oh * 0.16);

    // Blue eyes
    ctx.fillStyle = "#3b82f6"; // Blue
    ctx.fillRect(px + ow * 0.36, py - oh * 0.70, 5, 5);

    // Wider nostrils (2% wider than Omarosa's on her nose)
    ctx.fillStyle = "#000000";
    ctx.fillRect(px + ow * 0.52, py - oh * 0.62, 4, 3.5);
    ctx.fillRect(px + ow * 0.56, py - oh * 0.60, 4, 3.5);

    // Legs: Heavy thick stick bones
    ctx.strokeStyle = "#111827";
    ctx.lineWidth = 4.5; // heavy legs
    ctx.beginPath();
    ctx.moveTo(px - ow * 0.22, py - oh * 0.15);
    ctx.lineTo(px - ow * 0.22, py);
    ctx.moveTo(px + ow * 0.22, py - oh * 0.15);
    ctx.lineTo(px + ow * 0.22, py);
    ctx.stroke();

    // Pink feet/hoping hoof blocks
    ctx.fillStyle = "#ff85a2"; // pink hoofed feet
    ctx.fillRect(px - ow * 0.29, py - 4, 12, 4);
    ctx.fillRect(px + ow * 0.15, py - 4, 12, 4);

    // GOLD ANTLETS (since he's a bull with gold antlers)
    ctx.strokeStyle = "#eab308"; // Golden antlers
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    // Left Golden antler
    ctx.moveTo(px + ow * 0.28, py - oh * 0.75);
    ctx.lineTo(px + ow * 0.10, py - oh * 0.92);
    ctx.lineTo(px + ow * 0.04, py - oh * 0.86);
    
    // Right Golden antler
    ctx.moveTo(px + ow * 0.40, py - oh * 0.75);
    ctx.lineTo(px + ow * 0.58, py - oh * 0.92);
    ctx.lineTo(px + ow * 0.64, py - oh * 0.86);
    ctx.stroke();

    ctx.restore();
  }
};
