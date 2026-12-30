import { bullets, drawBullets, updateBullets } from '../entities/bullet'
import { drawEnemies, resetEnemies, updateEnemies } from '../entities/enemy'
import { drawPlayer, player, updatePlayer } from '../entities/player'
import { checkCollisions } from '../systems/collision'
import { resetState, state } from '../systems/state'
import { drawHud } from '../ui/hud'
import { drawBackground } from '../world/background'
import { drawStars, updateStars } from '../world/stars'
import { isDown } from './input'
import { drawBoss, resetBoss, updateBoss } from '../entities/boss'
import { updateWaves } from '../systems/waves'

function restart() {
  resetState()
  resetEnemies()
  resetBoss()
  bullets.length = 0
  player.x = 240
  player.y = 640
}

function update(dt: number) {
  updateStars(dt)

  if (state.gameOver || state.victory) {
    if (isDown('Enter')) restart()
    return
  }

  state.invulnerable = Math.max(0, state.invulnerable - dt)
  updatePlayer(dt)
  updateBullets(dt)
  updateWaves()
  updateEnemies(dt)
  updateBoss(dt)
  checkCollisions()
}

function draw(ctx: CanvasRenderingContext2D) {
  drawBackground(ctx)
  drawStars(ctx)
  drawEnemies(ctx)
  drawBullets(ctx)
  drawBoss(ctx)
  
  const hidden = Math.floor(state.invulnerable * 10) % 2 === 1
  if (!state.gameOver && !hidden) drawPlayer(ctx)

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