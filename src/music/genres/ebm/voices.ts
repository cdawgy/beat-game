import { fading, hall } from '../../voiceTools'
import { organBass, subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const bile = [7, 4, 7, 8, 4, 3, 4, 1]
const idol = [0, 0, 1, 0, 3, 1, 0, -1]
const chopped = (seconds: number) => ({ attack: 0.004, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { ...warpedBass(noteAt(step % 8 ? 0 : 1, 2), -5, 0.14), gain: 0.7 },
    { s: 'brakeDrum', n: 0, speed: 1.2, gain: 0.8, ...fading(0.12) },
    { s: 'snareBreak', n: 0, speed: 1.2, gain: 0.8, ...fading(0.1) },
  ],
  chargerAnswer: (step, noteAt) => [
    { ...warpedBass(noteAt(step % 8 ? 0 : 1, 2), 12, 0.24), gain: 0.6 },
    { ...organBass(noteAt(step % 8 ? 0 : 1, 2), 0.2), gain: 1.2 },
    { s: 'brakeDrum', n: 0, gain: 0.9, ...fading(0.26), ...hall },
    { s: 'snareBreak', n: 0, gain: 0.95, ...fading(0.24) },
    { s: 'clapWide', n: 0, gain: 0.6, ...fading(0.2) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'harpsichord', note: noteAt(pickByEighth(bile, step), 4), gain: 1.9, ...fading(0.18) },
    { s: 'rimClick', n: 0, speed: 1.5, gain: 1.1, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'harpsichord', note: noteAt(pickByEighth(bile, step), 4), gain: 1.7, ...fading(0.3), ...hall },
    { s: 'glockenspiel', note: noteAt(pickByEighth(bile, step), 5), gain: 0.9, ...fading(0.3), ...hall },
    { s: 'rimClick', n: 0, speed: 1.5, gain: 1.2, ...fading(0.08) },
    { s: 'anvil', n: 1, speed: 1.6, gain: 0.45, ...fading(0.14) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.3, ...chopped(0.3) },
    { s: 'anvil', n: 1, speed: 0.7, gain: 0.6, ...fading(0.3) },
    { s: 'kickHard', n: 0, speed: 0.8, gain: 0.75, ...fading(0.3) },
    { s: 'tomLow', n: 0, speed: 0.7, gain: 1.2, ...fading(0.32) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.15, ...chopped(0.42), ...hall },
    { ...warpedBass(noteAt(1, 2), -7, 0.34), gain: 0.42 },
    { s: 'anvil', n: 1, speed: 0.55, gain: 0.7, ...fading(0.45), ...hall },
    { s: 'warDrum', n: 0, speed: 0.8, gain: 1.05, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1.05 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(idol, step), 3), gain: 1.7, ...chopped(0.26) },
    { s: 'organ', note: noteAt(pickByEighth(idol, step), 3), gain: 1.3, ...chopped(0.24) },
    { ...warpedBass(noteAt(pickByEighth(idol, step), 2), -5, 0.22), gain: 0.6 },
    { s: 'warDrum', n: 1, gain: 1.2, ...fading(0.4) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(idol, step), 3), gain: 1.6, ...chopped(0.32), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(idol, step), 2), gain: 1.2, ...chopped(0.32), ...hall },
    { s: 'organ', note: noteAt(pickByEighth(idol, step), 4), gain: 1.2, ...chopped(0.3), ...hall },
    { ...warpedBass(noteAt(pickByEighth(idol, step), 2), 12, 0.3), gain: 0.5 },
    { s: 'anvil', n: 1, speed: 0.7, gain: 0.6, ...fading(0.4) },
    { s: 'warDrum', n: 0, speed: 0.85, gain: 1.2, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
