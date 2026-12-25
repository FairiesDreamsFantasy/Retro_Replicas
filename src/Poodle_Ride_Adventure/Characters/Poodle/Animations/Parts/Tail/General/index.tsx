import { renderPoodleTailStem } from '../Stem/General';
import { renderPoodleTailBallTip } from '../Ball_Tip/General';

export function renderPoodleTail(ctx: CanvasRenderingContext2D, centerX: number, bottomY: number, time: number) {
  const tailWag = Math.sin(time * 15) * 0.2;
  const springWag = Math.sin(time * 25) * 0.05;

  ctx.save();
  ctx.translate(centerX + 40, bottomY - 50);
  ctx.rotate(-Math.PI / 4 + tailWag + springWag); // Acute angle spring wag
  
  renderPoodleTailStem(ctx);
  renderPoodleTailBallTip(ctx);
  
  ctx.restore();
}
