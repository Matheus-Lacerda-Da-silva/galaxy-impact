import { bullets } from '../entities/bullet'
import { enemies, enemyShots, ENEMY_SIZE } from '../entities/enemy'
import { player } from '../entities/player'
import { state } from './state'

function touches(a: { x: number; y: number }, b: { x: number; y: number }, radius: number) {
  return Math.hypot(a.x - b.x, a.y - b.y) < radius
}

function damagePlayer() {
  state.lives -= 1
  state.invulnerable = 2
  if (state.lives <= 0) state.gameOver = true
}

export function checkCollisions() {
  for (let b = bullets.length - 1; b >= 0; b--) {
    for (let e = enemies.length - 1; e >= 0; e--) {
      if (touches(bullets[b], enemies[e], ENEMY_SIZE / 2 - 4)) {
        state.score += enemies[e].kind === 'purple' ? 150 : 100
        enemies.splice(e, 1)
        bullets.splice(b, 1)
        break
      }
    }
  }

  if (state.invulnerable > 0) return

  const shot = enemyShots.findIndex((s) => touches(s, player, 20))
  if (shot >= 0) {
    enemyShots.splice(shot, 1)
    damagePlayer()
    return
  }

  const crash = enemies.findIndex((enemy) => touches(enemy, player, 40))
  if (crash >= 0) {
    enemies.splice(crash, 1)
    damagePlayer()
  }
}