import { images, isReady } from '../core/assets'
import { WIDTH } from '../core/config'
import { enemyShots } from './enemy'

const BOSS_WIDTH = 240
const STOP_Y = 160

export const boss = {
  active: false,
  x: WIDTH / 2,
  y: -150,
  hp: 60,
  maxHp: 60,
}

let time = 0
let shootTimer = 1

export function resetBoss() {
  boss.active = false
  boss.x = WIDTH / 2
  boss.y = -150
  boss.hp = boss.maxHp
  time = 0
  shootTimer = 1
}

export function spawnBoss() {
  resetBoss()
  boss.active = true
}

export function bossHasArrived() {
  return boss.active && boss.y >= STOP_Y
}

export function updateBoss(dt: number) {
  if (!boss.active) return

  if (!bossHasArrived()) {
    boss.y = Math.min(STOP_Y, boss.y + 100 * dt)
    return
  }

  // com metade da vida, fica mais agressivo
  const angry = boss.hp <= boss.maxHp / 2

  time += dt * (angry ? 1.5 : 1)
  boss.x = WIDTH / 2 + Math.sin(time) * 120

  shootTimer -= dt
  if (shootTimer <= 0) {
    shootTimer = angry ? 0.8 : 1.3
    const side = angry ? 3 : 2 // tiros para cada lado do tiro central
    for (let i = -side; i <= side; i++) {
      enemyShots.push({ x: boss.x, y: boss.y + 50, vx: i * 70 })
    }
  }
}

export function drawBoss(ctx: CanvasRenderingContext2D) {
  const image = images.boss
  if (!boss.active || !isReady(image)) return
  const height = BOSS_WIDTH * (image.naturalHeight / image.naturalWidth)
  ctx.drawImage(image, boss.x - BOSS_WIDTH / 2, boss.y - height / 2, BOSS_WIDTH, height)
}