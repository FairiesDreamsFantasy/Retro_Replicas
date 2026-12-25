export interface PoodleTiaraInfo {
  type: 'tiara';
  color: string;
  gemColor: string;
  gemShape: 'heart';
  width: number;
}

export const POODLE_TIARA_INFO: PoodleTiaraInfo = {
  type: 'tiara',
  color: '#ff69b4',
  gemColor: '#ff1493',
  gemShape: 'heart',
  width: 60
};

export function renderPoodleTiara(ctx: CanvasRenderingContext2D, centerX: number, bottomY: number, leanOffset: number) {
  // Pink Tiara
  ctx.fillStyle = POODLE_TIARA_INFO.color;
  ctx.beginPath();
  ctx.moveTo(centerX - 30, bottomY - 220 + leanOffset);
  ctx.lineTo(centerX, bottomY - 250 + leanOffset);
  ctx.lineTo(centerX + 30, bottomY - 220 + leanOffset);
  ctx.closePath();
  ctx.fill();
  
  // Heart Gem
  ctx.fillStyle = POODLE_TIARA_INFO.gemColor;
  ctx.beginPath();
  ctx.arc(centerX, bottomY - 235 + leanOffset, 5, 0, Math.PI * 2);
  ctx.fill();
}
