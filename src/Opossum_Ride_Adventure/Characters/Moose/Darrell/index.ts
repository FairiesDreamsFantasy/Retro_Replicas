/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DARRELL_MOOSE } from "./profile";

export const DarrellMooseCharacter = {
  profile: DARRELL_MOOSE,
  draw3D: (ctx: CanvasRenderingContext2D, px: number, py: number, ow: number, oh: number) => {
    ctx.save();
    
    // Darrell is a dark-brown bull moose with a strong build and long features
    ctx.fillStyle = "#3f220f"; // Dark brown fur
    ctx.strokeStyle = "#1a0c03"; // Dark skin/shadow lines
    ctx.lineWidth = 2.0;

    // Torso: spacious rectangular frame block
    ctx.fillRect(px - ow * 0.38, py - oh * 0.54, ow * 0.76, oh * 0.38);
    ctx.strokeRect(px - ow * 0.38, py - oh * 0.54, ow * 0.76, oh * 0.38);

    // Retro wireframe split crossing (aesthetic pairing)
    ctx.beginPath();
    ctx.moveTo(px - ow * 0.38, py - oh * 0.54);
    ctx.lineTo(px + ow * 0.38, py - oh * 0.16);
    ctx.stroke();

    // Neck: block representation
    ctx.fillStyle = "#3f220f"; // Dark brown
    ctx.fillRect(px + ow * 0.22, py - oh * 0.74, ow * 0.24, oh * 0.26);
    ctx.strokeRect(px + ow * 0.22, py - oh * 0.74, ow * 0.24, oh * 0.26);

    // Head/Long Snout: 15% longer than other moose to represent his unique features
    ctx.fillStyle = "#2d170a"; // slightly darker brown for snout
    ctx.fillRect(px + ow * 0.44, py - oh * 0.70, ow * 0.19, oh * 0.15);
    ctx.strokeRect(px + ow * 0.44, py - oh * 0.70, ow * 0.19, oh * 0.15);

    // Green eyes: vibrant emerald
    ctx.fillStyle = "#10b981"; // Emerald green
    ctx.beginPath();
    ctx.arc(px + ow * 0.36, py - oh * 0.69, 3, 0, Math.PI * 2);
    ctx.fill();

    // Visible nostrils: circular 
    ctx.fillStyle = "#0a0502"; // dark nostrils
    ctx.beginPath();
    ctx.arc(px + ow * 0.56, py - oh * 0.64, 2.5, 0, Math.PI * 2);
    ctx.arc(px + ow * 0.59, py - oh * 0.62, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Ears: 4% larger than normal, depicted as pointy boxes with pinkish dark skin lining
    ctx.fillStyle = "#1c0d02"; // dark outer ear
    ctx.fillRect(px + ow * 0.15, py - oh * 0.81, ow * 0.10, oh * 0.13);
    ctx.fillStyle = "#4c1d1d"; // dark reddish/pink inner ear
    ctx.fillRect(px + ow * 0.17, py - oh * 0.79, ow * 0.07, oh * 0.10);
    ctx.strokeStyle = "#401c05";
    ctx.strokeRect(px + ow * 0.15, py - oh * 0.81, ow * 0.10, oh * 0.13);

    // Legs: heavy thick stick bones representing dark skin
    ctx.strokeStyle = "#1a0d04"; // dark skin tone
    ctx.lineWidth = 4.0;
    ctx.beginPath();
    ctx.moveTo(px - ow * 0.22, py - oh * 0.16);
    ctx.lineTo(px - ow * 0.22, py);
    ctx.moveTo(px + ow * 0.22, py - oh * 0.16);
    ctx.lineTo(px + ow * 0.22, py);
    ctx.stroke();

    // BLACK feet/hoof blocks (as requested: black hoofed feet)
    ctx.fillStyle = "#000000"; // Black hoofs
    ctx.fillRect(px - ow * 0.29, py - 3.5, 12, 3.5);
    ctx.fillRect(px + ow * 0.16, py - 3.5, 12, 3.5);

    // BLACK ANTLETS (as requested: black antlers)
    ctx.strokeStyle = "#000000"; // Black antlers
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    // Left Antler branch
    ctx.moveTo(px + ow * 0.28, py - oh * 0.76);
    ctx.lineTo(px + ow * 0.08, py - oh * 0.94);
    ctx.lineTo(px + ow * 0.02, py - oh * 0.88);
    // Right Antler branch
    ctx.moveTo(px + ow * 0.40, py - oh * 0.76);
    ctx.lineTo(px + ow * 0.60, py - oh * 0.94);
    ctx.lineTo(px + ow * 0.66, py - oh * 0.88);
    ctx.stroke();

    ctx.restore();
  }
};
