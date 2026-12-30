import { score } from '../systems/collision'

export function drawHud(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 20px monospace'
  ctx.fillText(`PONTUAÇÃO ${String(score.value).padStart(7, '0')}`, 16, 32)
}