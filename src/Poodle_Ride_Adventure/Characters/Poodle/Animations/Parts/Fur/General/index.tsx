export * from '../Skin/General';

export function renderPoodleFurTexture(ctx: CanvasRenderingContext2D, centerX: number, bottomY: number, leanOffset: number) {
  ctx.strokeStyle = "#f0f0f0";
  ctx.lineWidth = 1;
  for (let i = 0; i < 20; i++) {
    const angle = Math.random() * Math.PI * 2;
    const r = Math.random() * 50;
    ctx.beginPath();
    ctx.moveTo(centerX + Math.cos(angle) * r, bottomY - 100 + leanOffset + Math.sin(angle) * r);
    ctx.lineTo(centerX + Math.cos(angle) * (r + 5), bottomY - 100 + leanOffset + Math.sin(angle) * (r + 5));
    ctx.stroke();
  }
}
