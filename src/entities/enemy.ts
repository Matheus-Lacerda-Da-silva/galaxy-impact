import { images, isReady } from '../core/assets'
import { WIDTH } from '../core/config'

export const ENEMY_SIZE = 52
const COLUMNS = 6
const SPACING = 64

export type Enemy = {
  x: number
  y: number
  baseX: number
  targetY: number
  kind: 'purple' | 'blue'
}

export const enemies: Enemy[] = []
let time = 0

export function spawnWave() {
  const left = (WIDTH - (COLUMNS - 1) * SPACING) / 2
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < COLUMNS; col++) {
      const baseX = left + col * SPACING
      const targetY = 90 + row * SPACING
      enemies.push({ x: baseX, y: targetY - 320, baseX, targetY, kind: row === 0 ? 'purple' : 'blue' })
    }
  }
}

export function updateEnemies(dt: number) {
  time += dt
  for (const enemy of enemies) {
    enemy.y = Math.min(enemy.targetY, enemy.y + 220 * dt)
    enemy.x = enemy.baseX + Math.sin(time * 1.5) * 24
  }
  if (enemies.length === 0) spawnWave()
}

export function drawEnemies(ctx: CanvasRenderingContext2D) {
  for (const enemy of enemies) {
    const image = enemy.kind === 'purple' ? images.enemyPurple : images.enemyBlue
    if (!isReady(image)) continue
    const height = ENEMY_SIZE * (image.naturalHeight / image.naturalWidth)
    ctx.drawImage(image, enemy.x - ENEMY_SIZE / 2, enemy.y - height / 2, ENEMY_SIZE, height)
  }
}