export function renderPoodleNose(ctx: CanvasRenderingContext2D, centerX: number, centerY: number) {
  // Cartoon pink button round nose (no nostrils)
  ctx.fillStyle = "#ff69b4";
  ctx.beginPath();
  ctx.arc(centerX, centerY, 8, 0, Math.PI * 2);
  ctx.fill();
}
