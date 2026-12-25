/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PAYTON_MOOSE } from "./profile";

export const PaytonMooseCharacter = {
  profile: PAYTON_MOOSE,
  draw3D: (ctx: CanvasRenderingContext2D, px: number, py: number, ow: number, oh: number) => {
    ctx.save();
    
    // Payton is a very large brown bull moose: 8.8 ft tall and 12.8 ft long (reflected in larger rendering proportions)
    const scaleFactorY = 1.25; // 8.8 ft vs normal
    const scaleFactorX = 1.20; // 12.8 ft vs normal
    const swo = ow * scaleFactorX;
    const soh = oh * scaleFactorY;

    ctx.fillStyle = "#5c4033"; // Brown fur
    ctx.strokeStyle = "#2e1a11"; // Dark brown outline/shadowing
    ctx.lineWidth = 2.2;

    // Torso: Large massive block representation for 12.8ft long moose
    ctx.fillRect(px - swo * 0.42, py - soh * 0.52, swo * 0.84, soh * 0.36);
    ctx.strokeRect(px - swo * 0.42, py - soh * 0.52, swo * 0.84, soh * 0.36);

    // Retro design wire crossing lines for early 3D aesthetic
    ctx.beginPath();
    ctx.moveTo(px - swo * 0.42, py - soh * 0.52);
    ctx.lineTo(px + swo * 0.42, py - soh * 0.16);
    ctx.stroke();

    // Neck: Massive neck block
    ctx.fillStyle = "#5c4033";
    ctx.fillRect(px + swo * 0.20, py - soh * 0.72, swo * 0.26, soh * 0.28);
    ctx.strokeRect(px + swo * 0.20, py - soh * 0.72, swo * 0.26, soh * 0.28);

    // Head: Pointy jaw structure block
    ctx.fillRect(px + swo * 0.32, py - soh * 0.82, swo * 0.22, soh * 0.24);
    ctx.strokeRect(px + swo * 0.32, py - soh * 0.82, swo * 0.22, soh * 0.24);

    // Snout: 30% longer than typical bull moose snout
    ctx.fillStyle = "#463025"; // slightly darker brown for snout
    ctx.fillRect(px + swo * 0.48, py - soh * 0.76, swo * 0.23, soh * 0.16);
    ctx.strokeRect(px + swo * 0.48, py - soh * 0.76, swo * 0.23, soh * 0.16);

    // Eyes: Brown eyes
    ctx.fillStyle = "#7c2d12"; // Deep reddish-brown eye
    ctx.beginPath();
    ctx.arc(px + swo * 0.40, py - soh * 0.74, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Nostrils: Circular, visible, and carefully placed on the long snout
    ctx.fillStyle = "#0c0603";
    ctx.beginPath();
    ctx.arc(px + swo * 0.62, py - soh * 0.69, 3.0, 0, Math.PI * 2);
    ctx.arc(px + swo * 0.66, py - soh * 0.67, 3.0, 0, Math.PI * 2);
    ctx.fill();

    // Ears: 5% larger ears details
    ctx.fillStyle = "#33221a"; // Outer ears
    ctx.fillRect(px + swo * 0.18, py - soh * 0.89, swo * 0.12, soh * 0.15);
    ctx.fillStyle = "#6b3c3c"; // Inner ears flesh tone
    ctx.fillRect(px + swo * 0.20, py - soh * 0.87, swo * 0.08, soh * 0.11);
    ctx.strokeRect(px + swo * 0.18, py - soh * 0.89, swo * 0.12, soh * 0.15);

    // Legs: Supporting the massive 8.8ft high shoulder height
    ctx.strokeStyle = "#38251b";
    ctx.lineWidth = 5.0;
    ctx.beginPath();
    // Front leg
    ctx.moveTo(px + swo * 0.25, py - soh * 0.16);
    ctx.lineTo(px + swo * 0.25, py);
    // Back leg
    ctx.moveTo(px - swo * 0.25, py - soh * 0.16);
    ctx.lineTo(px - swo * 0.25, py);
    ctx.stroke();

    // Hoof: Reddish-Brown feet blocks as requested
    ctx.fillStyle = "#a13c24"; // Reddish-Brown hooves
    ctx.fillRect(px - swo * 0.33, py - 4.5, 14, 4.5);
    ctx.fillRect(px + swo * 0.17, py - 4.5, 14, 4.5);

    // Yellow antlers: Large spread representing magnificent yellow antlers
    ctx.strokeStyle = "#eab308"; // Solid yellow
    ctx.lineWidth = 4.0;
    ctx.beginPath();
    // Left antler tree
    ctx.moveTo(px + swo * 0.32, py - soh * 0.82);
    ctx.lineTo(px + swo * 0.08, py - soh * 0.98);
    ctx.lineTo(px + swo * 0.02, py - soh * 0.92);
    ctx.lineTo(px + swo * 0.08, py - soh * 0.98);
    ctx.lineTo(px - swo * 0.04, py - soh * 1.02);
    
    // Right antler tree
    ctx.moveTo(px + swo * 0.44, py - soh * 0.82);
    ctx.lineTo(px + swo * 0.68, py - soh * 0.98);
    ctx.lineTo(px + swo * 0.74, py - soh * 0.92);
    ctx.lineTo(px + swo * 0.68, py - soh * 0.98);
    ctx.lineTo(px + swo * 0.80, py - soh * 1.02);
    
    ctx.stroke();

    ctx.restore();
  }
};
