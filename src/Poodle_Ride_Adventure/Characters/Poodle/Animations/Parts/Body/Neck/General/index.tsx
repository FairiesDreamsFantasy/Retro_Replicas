export function renderPoodleNeck(ctx: CanvasRenderingContext2D, centerX: number, bottomY: number, leanOffset: number) {
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(centerX, bottomY - 100 + leanOffset, 60, 80, 0, 0, Math.PI * 2);
  ctx.fill();
}
