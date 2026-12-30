import { HEIGHT, WIDTH } from '../core/config'
import { state } from '../systems/state'

export function drawHud(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 20px monospace'
  ctx.textAlign = 'left'
  ctx.fillText(`PONTUAÇÃO ${String(state.score).padStart(7, '0')}`, 16, 32)
  ctx.textAlign = 'right'
  ctx.fillText(`VIDAS ${state.lives}`, WIDTH - 16, 32)

  if (state.gameOver) {
    ctx.textAlign = 'center'
    ctx.font = 'bold 48px monospace'
    ctx.fillText('GAME OVER', WIDTH / 2, HEIGHT / 2)
    ctx.font = 'bold 18px monospace'
    ctx.fillText('Pressione ENTER para jogar de novo', WIDTH / 2, HEIGHT / 2 + 40)
  }

  ctx.textAlign = 'left'
}