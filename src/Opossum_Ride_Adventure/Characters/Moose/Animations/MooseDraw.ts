/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Early 3-D Low-Polygon "Babylonian Method" graphics engine to render Moose.
 * Simulates a retro late-90s flat-shaded polygon asset with extreme segment shortcuts.
 */
export function drawMoose3D(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  ow: number,
  oh: number,
  isBull: boolean,
  colorOverride?: string
) {
  // --- BABYLONIAN 3-D POLY MESH SEGMENT RESTRUCTURING ---
  // A solid flat-shaded hexagonal box for the heavy torso chest
  ctx.fillStyle = colorOverride || "#451a03";
  ctx.strokeStyle = "#1c0700";
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  // Vertices of the low-poly torso
  ctx.moveTo(px - ow * 0.45, py - oh * 0.35);
  ctx.lineTo(px - ow * 0.2, py - oh * 0.58);
  ctx.lineTo(px + ow * 0.2, py - oh * 0.58);
  ctx.lineTo(px + ow * 0.45, py - oh * 0.4);
  ctx.lineTo(px + ow * 0.3, py - oh * 0.12);
  ctx.lineTo(px - ow * 0.3, py - oh * 0.12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Draw flat-face polygonal facets to look like a true SM64 low-poly 3D mesh
  ctx.fillStyle = "rgba(255, 255, 255, 0.08)"; // Facet highlight
  ctx.beginPath();
  ctx.moveTo(px - ow * 0.2, py - oh * 0.58);
  ctx.lineTo(px, py - oh * 0.35);
  ctx.lineTo(px - ow * 0.3, py - oh * 0.12);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "rgba(0, 0, 0, 0.15)"; // Facet shadow
  ctx.beginPath();
  ctx.moveTo(px + ow * 0.2, py - oh * 0.58);
  ctx.lineTo(px, py - oh * 0.35);
  ctx.lineTo(px + ow * 0.3, py - oh * 0.12);
  ctx.closePath();
  ctx.fill();

  // Rigid rectangular legs (Babylonian direct line segments)
  ctx.fillStyle = colorOverride || "#371502";
  ctx.strokeStyle = "#1c0700";
  ctx.lineWidth = 1.2;

  // Back leg block
  const lw = Math.max(3, ow * 0.09);
  ctx.fillRect(px - ow * 0.25 - lw/2, py - oh * 0.2, lw, oh * 0.2);
  ctx.strokeRect(px - ow * 0.25 - lw/2, py - oh * 0.2, lw, oh * 0.2);

  // Front leg block
  ctx.fillRect(px + ow * 0.22 - lw/2, py - oh * 0.2, lw, oh * 0.2);
  ctx.strokeRect(px + ow * 0.22 - lw/2, py - oh * 0.2, lw, oh * 0.2);

  // Blocky Flat Hooves
  ctx.fillStyle = "#111827";
  ctx.fillRect(px - ow * 0.25 - lw/2 - 1, py, lw + 2, 3);
  ctx.fillRect(px + ow * 0.22 - lw/2 - 1, py, lw + 2, 3);

  // Rigid neck and snout: drawn as flat-ish trapezoids connected with angular lines
  ctx.fillStyle = colorOverride || "#311102";
  ctx.beginPath();
  ctx.moveTo(px + ow * 0.15, py - oh * 0.52);
  ctx.lineTo(px + ow * 0.3, py - oh * 0.78);
  ctx.lineTo(px + ow * 0.55, py - oh * 0.78);
  ctx.lineTo(px + ow * 0.5, py - oh * 0.44);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Face facet shading helper
  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  ctx.beginPath();
  ctx.moveTo(px + ow * 0.3, py - oh * 0.78);
  ctx.lineTo(px + ow * 0.5, py - oh * 0.61);
  ctx.lineTo(px + ow * 0.5, py - oh * 0.44);
  ctx.closePath();
  ctx.fill();

  // Sharp blocky eye (Yellow pixel box representation)
  ctx.fillStyle = "#facc15";
  ctx.fillRect(px + ow * 0.38, py - oh * 0.72, 3, 3);

  // Angular, segmented palmated antlers for Bull Moose (SM64 wire/face hybrid check)
  if (isBull) {
    ctx.strokeStyle = "#b45309"; // Rough amber antlers
    ctx.lineWidth = Math.max(1.5, ow * 0.035);
    ctx.beginPath();
    
    // Left Palmate rigid branches
    ctx.moveTo(px + ow * 0.28, py - oh * 0.75);
    ctx.lineTo(px + ow * 0.12, py - oh * 0.88);
    ctx.lineTo(px + ow * 0.04, py - oh * 0.84);
    
    ctx.moveTo(px + ow * 0.18, py - oh * 0.82);
    ctx.lineTo(px + ow * 0.1, py - oh * 0.94);

    // Right Palmate rigid branches
    ctx.moveTo(px + ow * 0.42, py - oh * 0.75);
    ctx.lineTo(px + ow * 0.58, py - oh * 0.88);
    ctx.lineTo(px + ow * 0.66, py - oh * 0.84);
    
    ctx.moveTo(px + ow * 0.52, py - oh * 0.82);
    ctx.lineTo(px + ow * 0.6, py - oh * 0.94);

    ctx.stroke();
  }
}

/**
 * Highly simplified "Babylonian" 3-D extreme shortcut renderer for wild/mass-use moose and Rebecca.
 * Uses raw rectangular block segments, direct wireframes, and zero polygon refinements.
 */
export function drawMooseBabylonianShortcuts(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  ow: number,
  oh: number,
  isBull: boolean,
  colorOverride?: string
) {
  ctx.save();
  ctx.fillStyle = colorOverride || "#522510"; // Standard wild brown
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = 1.8;

  // Extreme shortcut Torso: just a single flat rectangular block!
  ctx.fillRect(px - ow * 0.38, py - oh * 0.52, ow * 0.76, oh * 0.36);
  ctx.strokeRect(px - ow * 0.38, py - oh * 0.52, ow * 0.76, oh * 0.36);

  // Facet wireframe "shortcut" crossing (creating the retro diagonal split)
  ctx.beginPath();
  ctx.moveTo(px - ow * 0.38, py - oh * 0.52);
  ctx.lineTo(px + ow * 0.38, py - oh * 0.16);
  ctx.stroke();

  // Neck and Head: Single solid block extending out
  ctx.fillStyle = colorOverride || "#3b1a0b";
  ctx.fillRect(px + ow * 0.22, py - oh * 0.72, ow * 0.24, oh * 0.24);
  ctx.strokeRect(px + ow * 0.22, py - oh * 0.72, ow * 0.24, oh * 0.24);

  // Snout: Extra little box
  ctx.fillRect(px + ow * 0.42, py - oh * 0.65, ow * 0.14, oh * 0.14);
  ctx.strokeRect(px + ow * 0.42, py - oh * 0.65, ow * 0.14, oh * 0.14);

  // Legs: Simple direct black stick bones (extreme shortcut, very mechanical)
  ctx.strokeStyle = "#111827";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  // Back leg
  ctx.moveTo(px - ow * 0.22, py - oh * 0.16);
  ctx.lineTo(px - ow * 0.22, py);
  // Front leg
  ctx.moveTo(px + ow * 0.22, py - oh * 0.16);
  ctx.lineTo(px + ow * 0.22, py);
  ctx.stroke();

  // Tiny flat feet blocks
  ctx.fillStyle = "#111827";
  ctx.fillRect(px - ow * 0.27, py - 3, 10, 3);
  ctx.fillRect(px + ow * 0.17, py - 3, 10, 3);

  // Antlers: extreme raw shortcut sticks
  if (isBull) {
    ctx.strokeStyle = "#a16207";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(px + ow * 0.28, py - oh * 0.72);
    ctx.lineTo(px + ow * 0.1, py - oh * 0.88);
    ctx.lineTo(px + ow * 0.05, py - oh * 0.83);
    ctx.moveTo(px + ow * 0.34, py - oh * 0.72);
    ctx.lineTo(px + ow * 0.48, py - oh * 0.88);
    ctx.lineTo(px + ow * 0.53, py - oh * 0.83);
    ctx.stroke();
  }

  ctx.restore();
}

export function drawMoosePolygons(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  ow: number,
  oh: number
) {
  ctx.strokeStyle = "#f87171";
  ctx.lineWidth = 1;
  ctx.strokeRect(px - ow / 2, py - oh, ow, oh);
  
  // Wireframe chest & back skeleton linkages
  ctx.beginPath();
  ctx.moveTo(px - ow / 2, py - oh);
  ctx.lineTo(px + ow / 2, py);
  ctx.moveTo(px - ow / 2, py);
  ctx.lineTo(px + ow / 2, py - oh);
  ctx.stroke();
}
