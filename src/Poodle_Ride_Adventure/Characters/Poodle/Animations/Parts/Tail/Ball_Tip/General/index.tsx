export function renderPoodleTailBallTip(ctx: CanvasRenderingContext2D) {
  const ballSize = 21; // 20 * 1.05 (+5% enlarged)
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(0, -60, ballSize, 0, Math.PI * 2);
  ctx.fill();
  
  // Furry texture on ball
  ctx.strokeStyle = "#f0f0f0";
  ctx.lineWidth = 1;
  for (let i = 0; i < 10; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.random() * ballSize;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r, -60 + Math.sin(a) * r);
    ctx.lineTo(Math.cos(a) * (r + 3), -60 + Math.sin(a) * (r + 3));
    ctx.stroke();
  }
}
