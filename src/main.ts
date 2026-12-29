import './style.css'
import { HEIGHT, WIDTH } from './core/config'
import { startGame } from './core/game'

const canvas = document.createElement('canvas')
canvas.width = WIDTH
canvas.height = HEIGHT
document.querySelector<HTMLDivElement>('#app')!.appendChild(canvas)

startGame(canvas.getContext('2d')!)