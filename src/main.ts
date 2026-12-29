import './style.css'
import { HEIGHT, WIDTH } from './core/config'

const canvas = document.createElement('canvas')
canvas.width = WIDTH
canvas.height = HEIGHT
document.querySelector<HTMLDivElement>('#app')!.appendChild(canvas)

const ctx = canvas.getContext('2d')!
ctx.fillStyle = '#080a24'
ctx.fillRect(0, 0, WIDTH, HEIGHT)

ctx.fillStyle = '#ffffff'
ctx.font = 'bold 32px monospace'
ctx.textAlign = 'center'
ctx.fillText('GALAXY IMPACT', WIDTH / 2, HEIGHT / 2)