import { HEIGHT, WIDTH } from '../core/config'
import { boss } from '../entities/boss'
import { state } from '../systems/state'
import { TOTAL_WAVES } from '../systems/waves'

function drawMessage(ctx: CanvasRenderingContext2D, title: string) {
  ctx.fillStyle = '#ffffff'
  ctx.textAlign = 'center'
  ctx.font = 'bold 40px monospace'
  ctx.fillText(title, WIDTH / 2, HEIGHT / 2)
  ctx.font = 'bold 18px monospace'
  ctx.fillText('Pressione ENTER para jogar de novo', WIDTH / 2, HEIGHT / 2 + 40)
}

export function drawHud(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 20px monospace'
  ctx.textAlign = 'left'
  ctx.fillText(`PONTUAÇÃO ${String(state.score).padStart(7, '0')}`, 16, 32)
  ctx.textAlign = 'right'
  ctx.fillText(`VIDAS ${state.lives}`, WIDTH - 16, 32)
  ctx.textAlign = 'left'

  if (boss.active) {
    ctx.fillText('CHEFE', 60, 62)
    ctx.fillStyle = '#2a3158'
    ctx.fillRect(130, 48, 290, 14)
    ctx.fillStyle = '#ff2d55'
    ctx.fillRect(130, 48, 290 * (boss.hp / boss.maxHp), 14)
  } else {
    ctx.fillText(`ONDA ${state.wave}/${TOTAL_WAVES}`, 16, 60)
  }

  if (state.gameOver) drawMessage(ctx, 'GAME OVER')
  if (state.victory) drawMessage(ctx, 'FASE 1 COMPLETA')
  ctx.textAlign = 'left'
}