/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SUSANNA_BELILI_MOOSE } from "./profile";

/**
 * Ultra-Babylonian 3-D extreme shortcut renderer for Susanna-Belili.
 * Matches the user mandate for extreme shortcuts and artistic vanity.
 */
export const SusannaMooseCharacter = {
  profile: SUSANNA_BELILI_MOOSE,
  draw3D: (ctx: CanvasRenderingContext2D, px: number, py: number, ow: number, oh: number) => {
    ctx.save();
    
    const colors = SUSANNA_BELILI_MOOSE.colors;

    /**
     * ULTRA-BABYLONIAN MAX: SM64-STYLE LOW-POLY SHADING
     * Uses flat-shaded geometric facets to simulate 64-bit hardware.
     */
    const drawFacet = (pts: {x: number, y: number}[], color: string, shading: number = 1) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for(let i=1; i<pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.closePath();
      ctx.fill();
      
      // Shading overlay
      if (shading !== 1) {
        ctx.fillStyle = shading < 1 ? `rgba(0,0,0,${1 - shading})` : `rgba(255,255,255,${shading - 1})`;
        ctx.fill();
      }
      ctx.strokeStyle = "rgba(0,0,0,0.2)";
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    // 1. Torso: Stocky faceted block
    const tL = px - ow * 0.45, tR = px + ow * 0.45, tT = py - oh * 0.55, tB = py - oh * 0.15;
    drawFacet([{x: tL, y: tT}, {x: tR, y: tT}, {x: tR, y: tB}, {x: tL, y: tB}], colors.bodyBase, 0.9);
    // Side facet for "3D" effect
    drawFacet([{x: tR, y: tT}, {x: tR + 10, y: tT - 5}, {x: tR + 10, y: tB - 5}, {x: tR, y: tB}], colors.bodyBase, 0.7);

    // 2. Saddle Mark (Pink with Blue border)
    drawFacet([{x: px - ow * 0.2, y: tT - 2}, {x: px + ow * 0.2, y: tT - 2}, {x: px + ow * 0.15, y: tT + 12}, {x: px - ow * 0.15, y: tT + 12}], colors.saddleMark, 1.1);
    ctx.strokeStyle = colors.saddleBorder;
    ctx.lineWidth = 3;
    ctx.stroke();

    // 3. Short Neck (Purple collar)
    const nL = px + ow * 0.25, nR = px + ow * 0.45, nT = py - oh * 0.7, nB = py - oh * 0.55;
    drawFacet([{x: nL, y: nT}, {x: nR, y: nT}, {x: nR, y: nB}, {x: nL, y: nB}], colors.collarMark, 0.85);

    // 4. Head: Low-poly block
    const hL = px + ow * 0.35, hR = px + ow * 0.65, hT = py - oh * 0.9, hB = py - oh * 0.65;
    drawFacet([{x: hL, y: hT}, {x: hR, y: hT}, {x: hR, y: hB}, {x: hL, y: hB}], colors.head, 1);
    drawFacet([{x: hR, y: hT}, {x: hR + 15, y: hT + 10}, {x: hR + 15, y: hB + 5}, {x: hR, y: hB}], colors.head, 0.8);

    // 5. Snout: 40% longer low-poly
    const sL = px + hR, sR = px + ow * 0.9, sT = py - oh * 0.8, sB = py - oh * 0.65;
    drawFacet([{x: hR, y: sT}, {x: sR, y: sT + 5}, {x: sR, y: sB}, {x: hR, y: sB}], colors.muzzle, 0.95);

    // 6. Eyes & Eyelashes
    ctx.fillStyle = colors.eyeLeft;
    ctx.fillRect(px + ow * 0.48, py - oh * 0.82, 4, 4);
    ctx.fillStyle = colors.eyeRight;
    ctx.fillRect(px + ow * 0.58, py - oh * 0.82, 4, 4);
    
    ctx.strokeStyle = colors.eyeBrow;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px + ow * 0.46, py - oh * 0.85); ctx.lineTo(px + ow * 0.52, py - oh * 0.85);
    ctx.moveTo(px + ow * 0.56, py - oh * 0.85); ctx.lineTo(px + ow * 0.62, py - oh * 0.85);
    ctx.stroke();

    // 7. Ears: 10% larger faceted
    drawFacet([{x: px + ow * 0.3, y: hT - 5}, {x: px + ow * 0.45, y: hT - 15}, {x: px + ow * 0.4, y: hT}], colors.innerEar, 1.1);

    // 8. Knees & Hooves: Sharp low-poly
    ctx.fillStyle = colors.knees;
    ctx.fillRect(px - ow * 0.3 - 3, py - oh * 0.2, 7, 7);
    ctx.fillRect(px + ow * 0.3 - 3, py - oh * 0.2, 7, 7);

    ctx.fillStyle = colors.hoof;
    drawFacet([{x: px - ow * 0.4, y: py}, {x: px - ow * 0.2, y: py}, {x: px - ow * 0.25, y: py - 8}, {x: px - ow * 0.35, y: py - 8}], colors.hoof, 0.7);
    drawFacet([{x: px + ow * 0.2, y: py}, {x: px + ow * 0.4, y: py}, {x: px + ow * 0.35, y: py - 8}, {x: px + ow * 0.25, y: py - 8}], colors.hoof, 0.7);

    // 9. Tail
    drawFacet([{x: px - ow * 0.45, y: py - oh * 0.45}, {x: px - ow * 0.55, y: py - oh * 0.4}, {x: px - ow * 0.5, y: py - oh * 0.5}], colors.tail, 1);

    ctx.restore();
  }
};
