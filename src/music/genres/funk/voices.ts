import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const pickTune = [4, 6, 7, 4, 2, 3, 4, 6]
const saxTune = [4, 4, 6, 4, 7, 6, 3, 4]
const falling = (step: number) => (step % 8 ? 0 : -3)

export const voices: EnemyVoices = {
  chargerCall: () => [
    { s: 'conga', n: 0, gain: 0.95, ...fading(0.14) },
    { s: 'tomHigh', n: 0, gain: 0.9, ...fading(0.16) },
  ],
  chargerAnswer: () => [
    { s: 'conga', n: 2, gain: 1.05, ...fading(0.24), ...hall },
    { s: 'tomHigh', n: 1, gain: 1.15, ...fading(0.3), ...hall },
    { s: 'conga', n: 1, speed: 0.85, wait: 0.06, gain: 0.8, ...fading(0.2) },
    { s: 'snareBreak', n: 0, gain: 0.5, ...fading(0.18) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'strumstick', note: noteAt(pickByEighth(pickTune, step), 4), gain: 1.3, ...fading(0.16) },
    { s: 'woodblock', n: 1, speed: 1.3, gain: 0.8, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'strumstick', note: noteAt(pickByEighth(pickTune, step), 4), gain: 1.7, ...fading(0.3), ...hall },
    { s: 'strumstick', note: noteAt(pickByEighth(pickTune, step) - 2, 4), gain: 1.2, wait: 0.03, ...fading(0.28), ...hall },
    { s: 'woodblock', n: 0, gain: 1.1, ...fading(0.12) },
  ],
  crusherCall: (step, noteAt) => [
    { s: 'bassPluck', note: noteAt(falling(step), 2), gain: 1.5, ...fading(0.3) },
    { s: 'tomLow', n: 0, speed: 0.8, gain: 1.1, ...fading(0.3) },
  ],
  crusherAnswer: (step, noteAt) => [
    { s: 'bassPluck', note: noteAt(falling(step), 2), gain: 1.8, ...fading(0.45), ...hall },
    { s: 'bassPluck', note: noteAt(falling(step) + 4, 2), gain: 1, ...fading(0.3) },
    { s: 'tomLow', n: 1, speed: 0.7, gain: 1.35, ...fading(0.5) },
    { s: 'kickDeep', n: 0, gain: 0.8, ...fading(0.35) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'saxophone', note: noteAt(pickByEighth(saxTune, step), 3), gain: 1.5, attack: 0.008, release: 0.05, lasts: 0.2 },
    { s: 'tomLow', n: 0, gain: 0.95, ...fading(0.25) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'saxophone', note: noteAt(pickByEighth(saxTune, step), 3), gain: 1.5, attack: 0.008, release: 0.08, lasts: 0.3, ...hall },
    { s: 'saxophone', note: noteAt(pickByEighth(saxTune, step) + 2, 3), gain: 1.15, attack: 0.008, release: 0.08, lasts: 0.3, ...hall },
    { s: 'vibraslap', n: 0, gain: 0.7, ...fading(0.5) },
    { s: 'tomLow', n: 1, speed: 0.75, gain: 1.3, ...fading(0.5) },
    { s: 'kickHard', n: 0, gain: 0.75, ...fading(0.35) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
