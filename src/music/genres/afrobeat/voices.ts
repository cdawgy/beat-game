import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const monkeyTune = [7, 4, 6, 7, 3, 4, 2, 0]
const stumpTune = [0, 0, 3, 4, 0, -1, 2, 0]
const judgeTune = [7, 7, 4, 6, 7, 9, 6, 4]
const blown = (seconds: number) => ({ attack: 0.01, release: 0.06, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'darbuka', n: 1, speed: 1.15, gain: 0.85, ...fading(0.1) },
    { s: 'cellosPluck', note: noteAt(pickByEighth(stumpTune, step), 2), gain: 0.9, ...fading(0.16) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'darbuka', n: 0, gain: 1.35, ...fading(0.24), ...hall },
    { s: 'darbuka', n: 3, wait: 0.05, gain: 0.9, ...fading(0.14) },
    { s: 'cellosPluck', note: noteAt(pickByEighth(stumpTune, step), 2), gain: 1.7, ...fading(0.35), ...hall },
    { s: 'cellosPluck', note: noteAt(pickByEighth(stumpTune, step) + 4, 2), gain: 1, ...fading(0.3) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'strumstick', note: noteAt(pickByEighth(monkeyTune, step), 3), gain: 1.2, ...fading(0.14) },
    { s: 'woodblock', n: 1, speed: 1.2, gain: 0.45, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'strumstick', note: noteAt(pickByEighth(monkeyTune, step), 3), gain: 1.9, ...fading(0.3), ...hall },
    { s: 'strumstick', note: noteAt(pickByEighth(monkeyTune, step) - 2, 3), gain: 1.2, wait: 0.03, ...fading(0.26), ...hall },
    { s: 'woodblock', n: 0, gain: 1.1, ...fading(0.12) },
  ],
  crusherCall: () => [
    { s: 'frameDrum', n: 0, speed: 0.95, gain: 0.85, ...fading(0.2) },
    { s: 'tomLow', n: 0, speed: 0.85, gain: 0.6, ...fading(0.2) },
  ],
  crusherAnswer: (step, noteAt) => [
    { s: 'frameDrum', n: 1, speed: 0.7, gain: 1.4, ...fading(0.5), ...hall },
    { s: 'tomLow', n: 1, speed: 0.65, gain: 1.3, ...fading(0.45) },
    { s: 'frameDrum', n: 0, speed: 0.85, wait: 0.07, gain: 0.8, ...fading(0.25) },
    { ...subDrop(noteAt(pickByEighth(stumpTune, step), 2), 0.45), gain: 0.95 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'saxophone', note: noteAt(pickByEighth(judgeTune, step), 3), gain: 0.8, ...blown(0.18) },
    { s: 'woodblock', n: 0, speed: 0.8, gain: 0.7, ...fading(0.1) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'saxophone', note: noteAt(pickByEighth(judgeTune, step), 3), gain: 1.7, ...blown(0.45), ...hall },
    { s: 'saxophone', note: noteAt(pickByEighth(judgeTune, step) - 3, 3), gain: 1.1, ...blown(0.4), ...hall },
    { s: 'woodblock', n: 1, speed: 0.6, gain: 1.2, ...fading(0.18) },
    { s: 'warDrum', n: 0, gain: 1.3, ...fading(0.6), ...hall },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
