export * from '../Ears/General';
export * from '../Eyes/General';
export * from '../Nose/General';

export function renderPoodleHead(ctx: CanvasRenderingContext2D, centerX: number, bottomY: number, leanOffset: number) {
  // Head perched on neck
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(centerX, bottomY - 180 + leanOffset, 50, 0, Math.PI * 2);
  ctx.fill();
}
