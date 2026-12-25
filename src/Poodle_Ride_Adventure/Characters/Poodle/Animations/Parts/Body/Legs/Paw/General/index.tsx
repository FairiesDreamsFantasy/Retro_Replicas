export function renderPoodlePaw(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number = 12) {
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}
