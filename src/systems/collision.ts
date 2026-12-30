import { bullets } from '../entities/bullet'
import { enemies, ENEMY_SIZE } from '../entities/enemy'

export const score = { value: 0 }

export function checkCollisions() {
  const radius = ENEMY_SIZE / 2 - 4

  for (let b = bullets.length - 1; b >= 0; b--) {
    for (let e = enemies.length - 1; e >= 0; e--) {
      // distância entre o tiro e o centro do inimigo
      if (Math.hypot(bullets[b].x - enemies[e].x, bullets[b].y - enemies[e].y) < radius) {
        score.value += enemies[e].kind === 'purple' ? 150 : 100
        enemies.splice(e, 1)
        bullets.splice(b, 1)
        break
      }
    }
  }
}