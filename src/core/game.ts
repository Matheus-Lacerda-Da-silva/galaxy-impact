import { drawPlayer, updatePlayer } from '../entities/player'
import { drawHud } from '../ui/hud'
import { drawStars, updateStars } from '../world/stars'
import { drawBullets, updateBullets } from '../entities/bullet'
import { drawBackground } from '../world/background'
import { drawEnemies, updateEnemies } from '../entities/enemy'
import { checkCollisions } from '../systems/collision'

function update(dt: number) {
  updateStars(dt)
  updatePlayer(dt)
  updateBullets(dt)
  updateEnemies(dt)
  checkCollisions()
}

function draw(ctx: CanvasRenderingContext2D) {
  drawBackground(ctx)
  drawStars(ctx)
  drawEnemies(ctx)
  drawBullets(ctx)
  drawPlayer(ctx)
  drawHud(ctx)
}

export function startGame(ctx: CanvasRenderingContext2D) {
  let last = performance.now()

  function loop(now: number) {
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now

    update(dt)
    draw(ctx)
    requestAnimationFrame(loop)
  }

  requestAnimationFrame(loop)
}