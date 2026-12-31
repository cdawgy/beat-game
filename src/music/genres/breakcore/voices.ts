import { fading, hall } from '../../voiceTools'
import { reese, subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const pageTune = [7, 9, 11, 7, 10, 9, 7, 4]
const echoTune = [7, 6, 7, 4, 8, 7, 4, 0]
const rearing = (step: number) => (step % 8 ? 0 : 4)
const bowed = (seconds: number) => ({ attack: 0.004, release: 0.06, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(rearing(step), 3), gain: 1.7, ...fading(0.18) },
    { ...reese(noteAt(rearing(step), 2), 500, 0.1), gain: 0.7 },
    { s: 'snareBreak', n: 0, speed: 1.2, gain: 0.85, ...fading(0.09) },
    { s: 'woodblock', n: 0, speed: 0.8, gain: 0.8, ...fading(0.07) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(rearing(step), 3), gain: 1.6, ...fading(0.26), ...hall },
    { s: 'harpsichord', note: noteAt(rearing(step), 3), gain: 1.2, ...fading(0.26), ...hall },
    { ...reese(noteAt(rearing(step), 2), 800, 0.2), gain: 0.6 },
    { s: 'snareBreak', n: 0, gain: 0.95, ...fading(0.2) },
    { s: 'kickBreak', n: 0, gain: 0.8, ...fading(0.2) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'harpsichord', note: noteAt(pickByEighth(pageTune, step), 4), gain: 1.8, ...fading(0.14) },
    { s: 'cabasa', n: 1, speed: 1.3, gain: 0.55, ...fading(0.06) },
    { s: 'rimClick', n: 0, speed: 1.4, gain: 1.05, ...fading(0.04) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'harpsichord', note: noteAt(pickByEighth(pageTune, step), 4), gain: 1.6, ...fading(0.28), ...hall },
    { s: 'harpsichord', note: noteAt(pickByEighth(pageTune, step), 4), gain: 0.7, wait: 0.08, ...fading(0.2), ...hall },
    { s: 'violinsShort', note: noteAt(pickByEighth(pageTune, step), 4), gain: 1.3, ...fading(0.24), ...hall },
    { s: 'rimClick', n: 0, speed: 1.3, gain: 1.25, ...fading(0.07) },
    { s: 'snareBreak', n: 0, speed: 1.6, gain: 0.55, ...fading(0.08) },
  ],
  crusherCall: (_, noteAt) => [
    { ...reese(noteAt(0, 2), 450, 0.28), gain: 0.6 },
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.3, ...bowed(0.28) },
    { s: 'kickHard', n: 0, speed: 0.85, gain: 0.8, ...fading(0.3) },
    { s: 'tomLow', n: 0, speed: 0.7, gain: 1.2, ...fading(0.3) },
  ],
  crusherAnswer: (_, noteAt) => [
    { ...reese(noteAt(0, 2), 800, 0.4), gain: 0.5 },
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.1, ...bowed(0.4), ...hall },
    { s: 'kickHard', n: 0, speed: 0.75, gain: 0.75, ...fading(0.4) },
    { s: 'giantDrum', n: 0, speed: 0.85, gain: 1, ...fading(0.6) },
    { s: 'crash', n: 1, speed: 0.8, gain: 0.3, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1.02 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'organ', note: noteAt(pickByEighth(echoTune, step), 3), gain: 1.6, ...bowed(0.22) },
    { s: 'violinsShort', note: noteAt(pickByEighth(echoTune, step), 4), gain: 1.4, ...fading(0.24) },
    { s: 'harpsichord', note: noteAt(pickByEighth(echoTune, step), 4), gain: 1, ...fading(0.22) },
    { ...reese(noteAt(pickByEighth(echoTune, step), 2), 700, 0.22), gain: 0.5 },
    { s: 'kickBreak', n: 0, gain: 0.95, ...fading(0.3) },
    { s: 'snareBreak', n: 0, gain: 0.6, ...fading(0.14) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'organ', note: noteAt(pickByEighth(echoTune, step), 3), gain: 1.45, ...bowed(0.3), ...hall },
    { s: 'violinsShort', note: noteAt(pickByEighth(echoTune, step), 4), gain: 1.25, ...fading(0.34), ...hall },
    { s: 'harpsichord', note: noteAt(pickByEighth(echoTune, step), 4), gain: 0.95, ...fading(0.3), ...hall },
    { s: 'harpsichord', note: noteAt(pickByEighth(echoTune, step), 4), gain: 0.55, wait: 0.09, ...fading(0.2), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(echoTune, step), 4), gain: 1, ...bowed(0.3) },
    { ...reese(noteAt(pickByEighth(echoTune, step), 2), 1100, 0.28), gain: 0.42 },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.15, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
