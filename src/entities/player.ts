import { HEIGHT, WIDTH } from '../core/config'
import { isDown } from '../core/input'

const SPEED = 320 
const HALF_W = 24
const HALF_H = 30

export const player = { x: 240, y: 640 }

export function updatePlayer(dt: number) {
  let dx = 0
  let dy = 0
  if (isDown('ArrowLeft', 'KeyA')) dx -= 1
  if (isDown('ArrowRight', 'KeyD')) dx += 1
  if (isDown('ArrowUp', 'KeyW')) dy -= 1
  if (isDown('ArrowDown', 'KeyS')) dy += 1

  // evita que a nave fique mais rápida na diagonal
  const length = Math.hypot(dx, dy) || 1
  player.x += (dx / length) * SPEED * dt
  player.y += (dy / length) * SPEED * dt

  // mantém a nave dentro da tela
  player.x = Math.max(HALF_W, Math.min(WIDTH - HALF_W, player.x))
  player.y = Math.max(HALF_H, Math.min(HEIGHT - HALF_H, player.y))
}

export function drawPlayer(ctx: CanvasRenderingContext2D) {
  const { x, y } = player

  // chama do motor
  ctx.fillStyle = '#35b6ff'
  ctx.beginPath()
  ctx.moveTo(x - 8, y + 20)
  ctx.lineTo(x, y + 36 + Math.random() * 8)
  ctx.lineTo(x + 8, y + 20)
  ctx.fill()

  // corpo
  ctx.fillStyle = '#e8ecff'
  ctx.beginPath()
  ctx.moveTo(x, y - HALF_H)
  ctx.lineTo(x + 9, y - 4)
  ctx.lineTo(x + HALF_W, y + 16)
  ctx.lineTo(x + HALF_W, y + 26)
  ctx.lineTo(x + 8, y + 20)
  ctx.lineTo(x - 8, y + 20)
  ctx.lineTo(x - HALF_W, y + 26)
  ctx.lineTo(x - HALF_W, y + 16)
  ctx.lineTo(x - 9, y - 4)
  ctx.closePath()
  ctx.fill()

  // cabine
  ctx.fillStyle = '#2f7bff'
  ctx.beginPath()
  ctx.ellipse(x, y, 5, 11, 0, 0, Math.PI * 2)
  ctx.fill()
}