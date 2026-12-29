import { isDown } from '../core/input'
import { player } from './player'

const SPEED = 600 
const COOLDOWN = 0.2 

export const bullets: { x: number; y: number }[] = []
let wait = 0

export function updateBullets(dt: number) {
  wait -= dt
  if (isDown('Space') && wait <= 0) {
    bullets.push({ x: player.x, y: player.y - 30 })
    wait = COOLDOWN
  }

  for (let i = bullets.length - 1; i >= 0; i--) {
    bullets[i].y -= SPEED * dt
    if (bullets[i].y < -20) bullets.splice(i, 1)
  }
}

export function drawBullets(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#5fd0ff'
  for (const bullet of bullets) ctx.fillRect(bullet.x - 2, bullet.y - 10, 4, 16)
}