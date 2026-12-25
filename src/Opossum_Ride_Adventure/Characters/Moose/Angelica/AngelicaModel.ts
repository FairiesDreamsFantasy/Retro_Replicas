/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ANGELICA_MOOSE } from "./profile";

/**
 * Ultra-Babylonian 3-D rendering for Angelica.
 * Follows specified dimensions and artistic integrity.
 */
export const AngelicaMooseCharacter = {
  profile: ANGELICA_MOOSE,
  draw3D: (ctx: CanvasRenderingContext2D, px: number, py: number, ow: number, oh: number, isPrisonUniform: boolean = false) => {
    ctx.save();
    
    const colors = ANGELICA_MOOSE.colors;

    const drawFacet = (pts: {x: number, y: number}[], color: string, shading: number = 1) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for(let i=1; i<pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.closePath();
      ctx.fill();
      
      if (shading !== 1) {
        ctx.fillStyle = shading < 1 ? `rgba(0,0,0,${1 - shading})` : `rgba(255,255,255,${shading - 1})`;
        ctx.fill();
      }
      ctx.strokeStyle = "rgba(0,0,0,0.2)";
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    // 1. Torso: Faceted block
    const tL = px - ow * 0.45, tR = px + ow * 0.45, tT = py - oh * 0.55, tB = py - oh * 0.15;
    const bodyColor = isPrisonUniform ? "#fde047" : colors.bodyBase; // Khaki/Yellow for prison
    drawFacet([{x: tL, y: tT}, {x: tR, y: tT}, {x: tR, y: tB}, {x: tL, y: tB}], bodyColor, 0.9);
    
    // Prison Uniform Details: "486" in yellow on black background with red border
    if (isPrisonUniform) {
      // Black rectangle
      ctx.fillStyle = "#000000";
      ctx.strokeStyle = "#ef4444"; // Red border
      ctx.lineWidth = 1;
      const rX = px - 12, rY = py - oh * 0.45, rW = 24, rH = 12;
      ctx.fillRect(rX, rY, rW, rH);
      ctx.strokeRect(rX, rY, rW, rH);
      
      // "486" text
      ctx.fillStyle = "#facc15"; // Yellow
      ctx.font = "bold 8px monospace";
      ctx.textAlign = "center";
      ctx.fillText("486", px, rY + 9);
    }

    // 2. Head: Low-poly block
    const hL = px + ow * 0.35, hR = px + ow * 0.65, hT = py - oh * 0.85, hB = py - oh * 0.65;
    drawFacet([{x: hL, y: hT}, {x: hR, y: hT}, {x: hR, y: hB}, {x: hL, y: hB}], colors.bodyBase, 1);

    // 3. Snout: 51% shorter
    const sL = hR, sR = hR + ow * 0.15, sT = py - oh * 0.8, sB = py - oh * 0.65;
    drawFacet([{x: hR, y: sT}, {x: sR, y: sT + 3}, {x: sR, y: sB}, {x: hR, y: sB}], colors.muzzle, 0.95);

    // 4. Eyes
    ctx.fillStyle = colors.eye;
    ctx.fillRect(px + ow * 0.48, py - oh * 0.78, 4, 4);
    ctx.fillRect(px + ow * 0.58, py - oh * 0.78, 4, 4);

    // 5. Antlers: Yes (imbalance), Pale Green
    ctx.strokeStyle = colors.antlers;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(px + ow * 0.45, hT); ctx.lineTo(px + ow * 0.35, hT - 15);
    ctx.moveTo(px + ow * 0.35, hT - 15); ctx.lineTo(px + ow * 0.25, hT - 20);
    ctx.moveTo(px + ow * 0.35, hT - 15); ctx.lineTo(px + ow * 0.4, hT - 25);
    
    ctx.moveTo(px + ow * 0.55, hT); ctx.lineTo(px + ow * 0.65, hT - 15);
    ctx.moveTo(px + ow * 0.65, hT - 15); ctx.lineTo(px + ow * 0.75, hT - 20);
    ctx.moveTo(px + ow * 0.65, hT - 15); ctx.lineTo(px + ow * 0.6, hT - 25);
    ctx.stroke();

    // 6. Ears
    drawFacet([{x: px + ow * 0.3, y: hT - 3}, {x: px + ow * 0.4, y: hT - 10}, {x: px + ow * 0.35, y: hT}], colors.innerEar, 1.1);
    drawFacet([{x: px + ow * 0.6, y: hT - 3}, {x: px + ow * 0.7, y: hT - 10}, {x: px + ow * 0.65, y: hT}], colors.innerEar, 1.1);

    // 7. Hooves: Pink
    ctx.fillStyle = colors.hoof;
    drawFacet([{x: px - ow * 0.35, y: py}, {x: px - ow * 0.2, y: py}, {x: px - ow * 0.25, y: py - 8}, {x: px - ow * 0.3, y: py - 8}], colors.hoof, 0.7);
    drawFacet([{x: px + ow * 0.2, y: py}, {x: px + ow * 0.35, y: py}, {x: px + ow * 0.3, y: py - 8}, {x: px + ow * 0.25, y: py - 8}], colors.hoof, 0.7);

    // 8. Garbage Picker Tool (if cleaning)
    if (isPrisonUniform) {
      ctx.strokeStyle = "#4b5563"; // Metal gray
      ctx.lineWidth = 2;
      ctx.beginPath();
      const toolX = px + ow * 0.4, toolY = py - oh * 0.2;
      ctx.moveTo(toolX, toolY);
      ctx.lineTo(toolX + 15, toolY + 25); // Long pole
      // Claw
      ctx.moveTo(toolX + 15, toolY + 25);
      ctx.lineTo(toolX + 12, toolY + 30);
      ctx.moveTo(toolX + 15, toolY + 25);
      ctx.lineTo(toolX + 18, toolY + 30);
      ctx.stroke();
      
      // Piece of garbage on the ground
      ctx.fillStyle = "#ef4444"; // Red crumpled paper
      ctx.beginPath();
      ctx.arc(toolX + 15, toolY + 32, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
};
