import React from 'react';
import { RiderPOVOverlay } from './Animations/Parts';
import { renderRiderHands } from './Animations/Parts/General';

export * from './General';
export * from './Animations';

export const PoodleOverlay = RiderPOVOverlay;

export function renderRiderPOV(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  bottomY: number,
  isGraspingCollar: boolean,
  leanOffset: number
) {
  if (isGraspingCollar) {
    renderRiderHands(ctx, centerX, bottomY, leanOffset);
  }
}
