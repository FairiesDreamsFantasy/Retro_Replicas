import React from 'react';
import { POODLE_DESCRIPTION_TEXT, POODLE_DESCRIPTION_INFO } from './Description';
import { renderPoodleTiara } from './Accessories/Tiara';
import { renderPoodleCollar } from './Accessories/Collar';
import { renderPoodleNeck } from './Animations/Parts/Body/Neck';
import { renderPoodleHead } from './Animations/Parts/Head';
import { renderPoodleFurTexture } from './Animations/Parts/Fur';
import { renderPoodleTail } from './Animations/Parts/Tail';

export * from './General';
export * from './Description';
export * from './Accessories';
export * from './Animations';

export const POODLE_DESCRIPTION = POODLE_DESCRIPTION_TEXT;

export const PoodleAsset = {
  name: POODLE_DESCRIPTION_INFO.name,
  description: POODLE_DESCRIPTION_TEXT,
  color: POODLE_DESCRIPTION_INFO.furColor,
  accessories: POODLE_DESCRIPTION_INFO.accessories
};

export function renderPoodleFullCharacter(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  isLeaning: boolean,
  isGraspingCollar: boolean,
  time: number
) {
  const centerX = width / 2;
  const bottomY = height;
  const leanOffset = isLeaning ? 50 : 0;

  ctx.save();

  // 1. Neck / Body
  renderPoodleNeck(ctx, centerX, bottomY, leanOffset);
  
  // 2. Furry Texture
  renderPoodleFurTexture(ctx, centerX, bottomY, leanOffset);

  // 3. Head Perched on Neck
  renderPoodleHead(ctx, centerX, bottomY, leanOffset);

  // 4. Pink Tiara with Heart Gem
  renderPoodleTiara(ctx, centerX, bottomY, leanOffset);

  // 5. Tail
  renderPoodleTail(ctx, centerX, bottomY, time);

  // 6. Grasping & Collar
  if (isGraspingCollar) {
    ctx.fillStyle = "#ffdbac"; // Peach skin hint
    ctx.beginPath();
    ctx.arc(centerX - 70, bottomY - 120 + leanOffset, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(centerX + 70, bottomY - 120 + leanOffset, 20, 0, Math.PI * 2);
    ctx.fill();

    renderPoodleCollar(ctx, centerX, bottomY, leanOffset);
  }

  ctx.restore();
}
