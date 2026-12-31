import { fading, hall } from '../../voiceTools'
import { organBass, subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const fan = [7, 6, 7, 4, 8, 7, 6, 4]
const duel = [0, 4, 3, 4, 6, 4, 1, 4]
const chopped = (seconds: number) => ({ attack: 0.004, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'piano', note: noteAt(step % 8 ? 4 : 0, 3), gain: 1.7, ...fading(0.2) },
    { ...organBass(noteAt(0, 2), 0.1), gain: 1.2 },
    { s: 'woodblock', n: 0, speed: 0.8, gain: 1.1, ...fading(0.08) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'piano', note: noteAt(step % 8 ? 4 : 0, 3), gain: 1.6, ...fading(0.32), ...hall },
    { s: 'piano', note: noteAt(step % 8 ? 6 : 2, 3), gain: 1.3, ...fading(0.32), ...hall },
    { s: 'cellosShort', note: noteAt(0, 3), gain: 1.4, ...fading(0.3) },
    { ...organBass(noteAt(0, 2), 0.2), gain: 1.2 },
    { s: 'snarePop', n: 0, gain: 0.85, ...fading(0.22) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'violinsPluck', note: noteAt(pickByEighth(fan, step), 4), gain: 2.3, ...fading(0.18) },
    { s: 'rimClick', n: 0, speed: 1.4, gain: 1.1, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'violinsPluck', note: noteAt(pickByEighth(fan, step), 4), gain: 2, ...fading(0.3), ...hall },
    { s: 'piano', note: noteAt(pickByEighth(fan, step), 5), gain: 1.3, ...fading(0.3), ...hall },
    { s: 'rimClick', n: 0, speed: 1.4, gain: 1.2, ...fading(0.08) },
    { s: 'woodblock', n: 0, speed: 1.5, gain: 0.8, ...fading(0.1) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'cellosShort', note: noteAt(0, 2), gain: 1.7, ...chopped(0.3) },
    { s: 'piano', note: noteAt(0, 2), gain: 1.4, ...fading(0.3) },
    { ...warpedBass(noteAt(0, 2), -5, 0.26), gain: 0.45 },
    { s: 'kickDeep', n: 0, gain: 0.85, ...fading(0.3) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'cellosShort', note: noteAt(0, 2), gain: 1.6, ...chopped(0.42), ...hall },
    { s: 'piano', note: noteAt(0, 1), gain: 1.4, ...fading(0.45), ...hall },
    { s: 'piano', note: noteAt(1, 2), gain: 1.1, ...fading(0.4) },
    { s: 'warDrum', n: 0, speed: 0.85, gain: 1, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1.05 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'violinsShort', note: noteAt(pickByEighth(duel, step), 4), gain: 1.5, ...chopped(0.24) },
    { s: 'cellosShort', note: noteAt(pickByEighth(duel, step), 3), gain: 1.5, ...chopped(0.24) },
    { s: 'piano', note: noteAt(pickByEighth(duel, step), 3), gain: 1.3, ...fading(0.26) },
    { s: 'warDrum', n: 1, gain: 1.2, ...fading(0.4) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'violinsShort', note: noteAt(pickByEighth(duel, step), 4), gain: 1.4, ...chopped(0.3), ...hall },
    { s: 'violinsShort', note: noteAt(pickByEighth(duel, step) + 2, 4), gain: 1.1, ...chopped(0.3), ...hall },
    { s: 'cellosShort', note: noteAt(pickByEighth(duel, step), 3), gain: 1.4, ...chopped(0.3) },
    { s: 'piano', note: noteAt(pickByEighth(duel, step), 2), gain: 1.3, ...fading(0.4), ...hall },
    { ...warpedBass(noteAt(pickByEighth(duel, step), 2), 12, 0.3), gain: 0.42 },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1 },
  ],
}
