import { fading, hall } from '../../voiceTools'
import { organBass, subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const arrowTune = [4, 7, 2, 4, 6, 4, 7, 9]
const chantTune = [0, 3, 1, 0, 4, 3, 0, 1]
const lunging = (step: number) => (step % 8 ? 0 : -3)
const chopped = (seconds: number) => ({ attack: 0.004, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'fmKeys', note: noteAt(lunging(step), 4), gain: 1.29, ...fading(0.18) },
    { ...organBass(noteAt(lunging(step), 2), 0.1), gain: 1.6 },
    { s: 'snareGarage', n: 0, speed: 1.2, gain: 0.85, ...fading(0.1) },
    { s: 'rimClick', n: 0, speed: 0.8, gain: 0.91, ...fading(0.08) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'fmKeys', note: noteAt(lunging(step), 4), gain: 1.16, ...fading(0.26), ...hall },
    { s: 'fmKeys', note: noteAt(lunging(step) + 2, 4), gain: 1, ...fading(0.26), ...hall },
    { ...organBass(noteAt(lunging(step), 2), 0.2), gain: 1.25 },
    { s: 'snareGarage', n: 0, gain: 0.89, ...fading(0.24) },
    { s: 'clapWide', n: 0, gain: 0.68, ...fading(0.2) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'vibraphone', note: noteAt(pickByEighth(arrowTune, step), 4), gain: 2.35, ...fading(0.18) },
    { s: 'rimClick', n: 0, speed: 1.3, gain: 1.27, ...fading(0.06) },
    { s: 'cabasa', n: 1, gain: 0.51, ...fading(0.08) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'vibraphone', note: noteAt(pickByEighth(arrowTune, step), 4), gain: 1.66, ...fading(0.3), ...hall },
    { s: 'harp', note: noteAt(pickByEighth(arrowTune, step), 4), gain: 1.5, ...fading(0.3), ...hall },
    { s: 'rimClick', n: 0, speed: 1.3, gain: 1.28, ...fading(0.08) },
    { s: 'clapWide', n: 1, speed: 1.4, gain: 0.73, ...fading(0.12) },
    { s: 'cabasa', n: 0, gain: 0.66, ...fading(0.14) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.43, ...chopped(0.3) },
    { ...warpedBass(noteAt(0, 2), -5, 0.26), gain: 0.49 },
    { s: 'kickHouse', n: 0, speed: 0.85, gain: 0.81, ...fading(0.3) },
    { s: 'tomLow', n: 0, speed: 0.75, gain: 1.25, ...fading(0.32) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.16, ...chopped(0.42), ...hall },
    { ...warpedBass(noteAt(0, 2), 12, 0.38), gain: 0.38 },
    { s: 'kickHouse', n: 0, speed: 0.75, gain: 0.76, ...fading(0.4) },
    { s: 'warDrum', n: 0, speed: 0.85, gain: 1.03, ...fading(0.6) },
    { s: 'clapWide', n: 0, speed: 0.6, gain: 0.38, ...fading(0.3) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1.01 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'organ', note: noteAt(pickByEighth(chantTune, step), 3), gain: 1.77, ...chopped(0.24) },
    { s: 'organ', note: noteAt(pickByEighth(chantTune, step), 4), gain: 1.63, ...chopped(0.22) },
    { ...warpedBass(noteAt(pickByEighth(chantTune, step), 2), -5, 0.22), gain: 0.61 },
    { s: 'warDrum', n: 1, gain: 1.23, ...fading(0.4) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'organ', note: noteAt(pickByEighth(chantTune, step), 3), gain: 1.54, ...chopped(0.26), ...hall },
    { s: 'organ', note: noteAt(pickByEighth(chantTune, step), 4), gain: 1.38, ...chopped(0.24), ...hall },
    { s: 'violinsShort', note: noteAt(pickByEighth(chantTune, step), 4), gain: 1.19, ...fading(0.3) },
    { ...warpedBass(noteAt(pickByEighth(chantTune, step), 2), 12, 0.28), gain: 0.5 },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.21, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.07 },
  ],
}
