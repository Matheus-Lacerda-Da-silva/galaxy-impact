import { HEIGHT, WIDTH } from '../core/config'

const stars = Array.from({ length: 90 }, () => ({
  x: Math.random() * WIDTH,
  y: Math.random() * HEIGHT,
  size: Math.random() * 2 + 0.5,
}))

export function updateStars(dt: number) {
  for (const star of stars) {
    // estrelas maiores descem mais rápido e dão profundidade
    star.y = (star.y + star.size * 40 * dt) % HEIGHT
  }
}

export function drawStars(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#b9c2ff'
  for (const star of stars) ctx.fillRect(star.x, star.y, star.size, star.size)
}