export const state = {
  score: 0,
  lives: 3,
  wave: 0,
  invulnerable: 0, // segundos de proteção depois de levar dano
  gameOver: false,
  victory: false,
}

export function resetState() {
  state.score = 0
  state.lives = 3
  state.wave = 0
  state.invulnerable = 0
  state.gameOver = false
  state.victory = false
}