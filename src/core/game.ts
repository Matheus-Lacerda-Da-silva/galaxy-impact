import { drawPlayer, updatePlayer } from '../entities/player'
import { drawHud } from '../ui/hud'
import { drawStars, updateStars } from '../world/stars'
import { HEIGHT, WIDTH } from './config'

function update(dt: number) {
  updateStars(dt)
  updatePlayer(dt)
}

function draw(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#080a24'
  ctx.fillRect(0, 0, WIDTH, HEIGHT)
  drawStars(ctx)
  drawPlayer(ctx)
  drawHud(ctx)
}

export function startGame(ctx: CanvasRenderingContext2D) {
  let last = performance.now()

  function loop(now: number) {
    // dt = segundos desde o último quadro
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now

    update(dt)
    draw(ctx)
    requestAnimationFrame(loop)
  }

  requestAnimationFrame(loop)
}