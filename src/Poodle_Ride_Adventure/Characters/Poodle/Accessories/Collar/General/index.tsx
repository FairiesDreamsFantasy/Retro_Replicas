export interface PoodleCollarInfo {
  type: 'collar';
  baseColor: string;
  diamondColor: string;
  diamondCount: number;
  width: number;
  height: number;
}

export const POODLE_COLLAR_INFO: PoodleCollarInfo = {
  type: 'collar',
  baseColor: '#ff69b4',
  diamondColor: '#ffffff',
  diamondCount: 5,
  width: 120,
  height: 20
};

export function renderPoodleCollar(ctx: CanvasRenderingContext2D, centerX: number, bottomY: number, leanOffset: number) {
  // Collar (Pink with white diamonds)
  ctx.fillStyle = POODLE_COLLAR_INFO.baseColor;
  ctx.fillRect(centerX - 60, bottomY - 130 + leanOffset, POODLE_COLLAR_INFO.width, POODLE_COLLAR_INFO.height);
  
  ctx.fillStyle = POODLE_COLLAR_INFO.diamondColor;
  for (let i = 0; i < POODLE_COLLAR_INFO.diamondCount; i++) {
    ctx.beginPath();
    ctx.moveTo(centerX - 50 + i * 25, bottomY - 120 + leanOffset);
    ctx.lineTo(centerX - 45 + i * 25, bottomY - 125 + leanOffset);
    ctx.lineTo(centerX - 40 + i * 25, bottomY - 120 + leanOffset);
    ctx.lineTo(centerX - 45 + i * 25, bottomY - 115 + leanOffset);
    ctx.closePath();
    ctx.fill();
  }
}
