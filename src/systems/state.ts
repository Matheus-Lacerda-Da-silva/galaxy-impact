export const state = {
  score: 0,
  lives: 3,
  invulnerable: 0, 
  gameOver: false,
}

export function resetState() {
  state.score = 0
  state.lives = 3
  state.invulnerable = 0
  state.gameOver = false
}