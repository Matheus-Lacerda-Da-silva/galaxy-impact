import { images, isReady } from '../core/assets'
import { HEIGHT, WIDTH } from '../core/config'

export function drawBackground(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#080a24'
  ctx.fillRect(0, 0, WIDTH, HEIGHT)

  const image = images.background
  if (!isReady(image)) return

  const scale = Math.max(WIDTH / image.naturalWidth, HEIGHT / image.naturalHeight)
  const w = image.naturalWidth * scale
  const h = image.naturalHeight * scale
  ctx.drawImage(image, (WIDTH - w) / 2, (HEIGHT - h) / 2, w, h)
}