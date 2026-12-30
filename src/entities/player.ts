import { HEIGHT, WIDTH } from '../core/config'
import { isDown } from '../core/input'
import { images, isReady } from '../core/assets'

const SPEED = 320 
const SPRITE_WIDTH = 72
const HALF_W = 32
const HALF_H = 36

export const player = { x: 240, y: 640 }

export function updatePlayer(dt: number) {
  let dx = 0
  let dy = 0
  if (isDown('ArrowLeft', 'KeyA')) dx -= 1
  if (isDown('ArrowRight', 'KeyD')) dx += 1
  if (isDown('ArrowUp', 'KeyW')) dy -= 1
  if (isDown('ArrowDown', 'KeyS')) dy += 1

 
  const length = Math.hypot(dx, dy) || 1
  player.x += (dx / length) * SPEED * dt
  player.y += (dy / length) * SPEED * dt

 
  player.x = Math.max(HALF_W, Math.min(WIDTH - HALF_W, player.x))
  player.y = Math.max(HALF_H, Math.min(HEIGHT - HALF_H, player.y))
}

export function drawPlayer(ctx: CanvasRenderingContext2D) {
  const image = images.player
  if (!isReady(image)) return

  // mantém a proporção original da imagem
  const height = SPRITE_WIDTH * (image.naturalHeight / image.naturalWidth)
  ctx.drawImage(image, player.x - SPRITE_WIDTH / 2, player.y - height / 2, SPRITE_WIDTH, height)
}