import { boss, spawnBoss } from '../entities/boss'
import { enemies, spawnWave } from '../entities/enemy'
import { state } from './state'

export const TOTAL_WAVES = 3

export function updateWaves() {
  if (enemies.length > 0 || boss.active || state.victory) return

  if (state.wave < TOTAL_WAVES) {
    state.wave += 1
    spawnWave()
  } else {
    spawnBoss()
  }
}