export interface RiderHandsInfo {
  color: string;
  radius: number;
  spread: number;
}

export const RIDER_HANDS_INFO: RiderHandsInfo = {
  color: '#ffdbac',
  radius: 20,
  spread: 70
};

export function renderRiderHands(ctx: CanvasRenderingContext2D, centerX: number, bottomY: number, leanOffset: number) {
  ctx.fillStyle = RIDER_HANDS_INFO.color;
  // Left Hand
  ctx.beginPath();
  ctx.arc(centerX - RIDER_HANDS_INFO.spread, bottomY - 120 + leanOffset, RIDER_HANDS_INFO.radius, 0, Math.PI * 2);
  ctx.fill();
  // Right Hand
  ctx.beginPath();
  ctx.arc(centerX + RIDER_HANDS_INFO.spread, bottomY - 120 + leanOffset, RIDER_HANDS_INFO.radius, 0, Math.PI * 2);
  ctx.fill();
}
