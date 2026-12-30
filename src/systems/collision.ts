import { boss, bossHasArrived } from '../entities/boss'
import { bullets } from '../entities/bullet'
import { enemies, enemyShots, ENEMY_SIZE } from '../entities/enemy'
import { player } from '../entities/player'
import { state } from './state'

type Point = { x: number; y: number }

function touches(a: Point, b: Point, radius: number) {
  return Math.hypot(a.x - b.x, a.y - b.y) < radius
}

function insideBoss(point: Point, halfWidth: number, halfHeight: number) {
  return (
    boss.active &&
    Math.abs(point.x - boss.x) < halfWidth &&
    Math.abs(point.y - boss.y) < halfHeight
  )
}

function damagePlayer() {
  state.lives -= 1
  state.invulnerable = 2
  if (state.lives <= 0) state.gameOver = true
}

function damageBoss() {
  boss.hp -= 1
  state.score += 10
  if (boss.hp <= 0) {
    boss.active = false
    enemyShots.length = 0
    state.score += 5000
    state.victory = true
  }
}

export function checkCollisions() {
  for (let b = bullets.length - 1; b >= 0; b--) {
    if (bossHasArrived() && insideBoss(bullets[b], 90, 45)) {
      bullets.splice(b, 1)
      damageBoss()
      continue
    }

    for (let e = enemies.length - 1; e >= 0; e--) {
      if (touches(bullets[b], enemies[e], ENEMY_SIZE / 2 - 4)) {
        state.score += enemies[e].kind === 'purple' ? 150 : 100
        enemies.splice(e, 1)
        bullets.splice(b, 1)
        break
      }
    }
  }

  if (state.victory || state.invulnerable > 0) return

  const shot = enemyShots.findIndex((s) => touches(s, player, 20))
  if (shot >= 0) {
    enemyShots.splice(shot, 1)
    damagePlayer()
    return
  }

  if (insideBoss(player, 100, 65)) {
    damagePlayer()
    return
  }

  const crash = enemies.findIndex((enemy) => touches(enemy, player, 40))
  if (crash >= 0) {
    enemies.splice(crash, 1)
    damagePlayer()
  }
}