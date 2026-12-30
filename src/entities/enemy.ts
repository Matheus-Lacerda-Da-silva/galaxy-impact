import { images, isReady } from '../core/assets'
import { HEIGHT, WIDTH } from '../core/config'
import { player } from './player'

export const ENEMY_SIZE = 52
const COLUMNS = 6
const SPACING = 64
const DIVE_EVERY = 2 
const SHOOT_EVERY = 1.1 

export type Enemy = {
  x: number
  y: number
  baseX: number
  targetY: number
  kind: 'purple' | 'blue'
  diving: boolean
  vx: number
}

export const enemies: Enemy[] = []
export const enemyShots: { x: number; y: number; vx: number }[] = []

let time = 0
let diveTimer = DIVE_EVERY
let shootTimer = SHOOT_EVERY

export function spawnWave() {
  const left = (WIDTH - (COLUMNS - 1) * SPACING) / 2
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < COLUMNS; col++) {
      const baseX = left + col * SPACING
      const targetY = 90 + row * SPACING
      enemies.push({
        x: baseX,
        y: targetY - 320,
        baseX,
        targetY,
        kind: row === 0 ? 'purple' : 'blue',
        diving: false,
        vx: 0,
      })
    }
  }
}

export function resetEnemies() {
  enemies.length = 0
  enemyShots.length = 0
  diveTimer = DIVE_EVERY
  shootTimer = SHOOT_EVERY
}

function randomReadyEnemy() {
  const ready = enemies.filter((enemy) => !enemy.diving && enemy.y === enemy.targetY)
  return ready[Math.floor(Math.random() * ready.length)]
}

export function updateEnemies(dt: number) {
  if (enemies.length === 0) spawnWave()
  time += dt

  for (const enemy of enemies) {
    if (enemy.diving) {
      enemy.x += enemy.vx * dt
      enemy.y += 260 * dt
      if (enemy.y > HEIGHT + 40) {
        enemy.diving = false
        enemy.y = -40
      }
    } else {
      enemy.y = Math.min(enemy.targetY, enemy.y + 220 * dt)
      enemy.x = enemy.baseX + Math.sin(time * 1.5) * 24
    }
  }

  diveTimer -= dt
  if (diveTimer <= 0) {
    diveTimer = DIVE_EVERY
    const diver = randomReadyEnemy()
    if (diver) {
      diver.diving = true
      diver.vx = (player.x - diver.x) * 0.6 
    }
  }

  shootTimer -= dt
  if (shootTimer <= 0) {
    shootTimer = SHOOT_EVERY
    const shooter = randomReadyEnemy()
    if (shooter) {
      enemyShots.push({ x: shooter.x, y: shooter.y + 20, vx: (player.x - shooter.x) * 0.3 })
    }
  }

  for (let i = enemyShots.length - 1; i >= 0; i--) {
    const shot = enemyShots[i]
    shot.x += shot.vx * dt
    shot.y += 260 * dt
    if (shot.y > HEIGHT + 20) enemyShots.splice(i, 1)
  }
}

export function drawEnemies(ctx: CanvasRenderingContext2D) {
  for (const enemy of enemies) {
    const image = enemy.kind === 'purple' ? images.enemyPurple : images.enemyBlue
    if (!isReady(image)) continue
    const height = ENEMY_SIZE * (image.naturalHeight / image.naturalWidth)
    ctx.drawImage(image, enemy.x - ENEMY_SIZE / 2, enemy.y - height / 2, ENEMY_SIZE, height)
  }

  ctx.fillStyle = '#ff4d6d'
  for (const shot of enemyShots) {
    ctx.beginPath()
    ctx.arc(shot.x, shot.y, 5, 0, Math.PI * 2)
    ctx.fill()
  }
}