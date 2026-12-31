import { fading, hall } from '../../voiceTools'
import { organBass, subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const sting = [4, 4, 5, 4, 2, 1, 0, 1]
const caravan = [0, 1, 4, 1, 0, 5, 4, 1]
const chopped = (seconds: number) => ({ attack: 0.004, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'marimba', note: noteAt(step % 8 ? 0 : 1, 3), gain: 1.6, ...fading(0.2) },
    { ...organBass(noteAt(0, 2), 0.1), gain: 1.3 },
    { s: 'darbuka', n: 0, gain: 1.1, ...fading(0.12) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'marimba', note: noteAt(step % 8 ? 0 : 1, 3), gain: 1.5, ...fading(0.3), ...hall },
    { s: 'marimba', note: noteAt(step % 8 ? 4 : 5, 3), gain: 1.3, ...fading(0.3), ...hall },
    { ...organBass(noteAt(0, 2), 0.22), gain: 1.3 },
    { s: 'darbuka', n: 0, gain: 1.1, ...fading(0.2) },
    { s: 'snarePop', n: 0, gain: 0.8, ...fading(0.2) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'psaltery', note: noteAt(pickByEighth(sting, step), 4), gain: 1.9, ...fading(0.2) },
    { s: 'rimClick', n: 0, speed: 1.4, gain: 1.1, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'psaltery', note: noteAt(pickByEighth(sting, step), 4), gain: 1.7, ...fading(0.32), ...hall },
    { s: 'harp', note: noteAt(pickByEighth(sting, step), 4), gain: 1.4, ...fading(0.3), ...hall },
    { s: 'rimClick', n: 0, speed: 1.4, gain: 1.2, ...fading(0.08) },
    { s: 'shakerSlap', n: 0, gain: 0.7, ...fading(0.14) },
  ],
  crusherCall: (_, noteAt) => [
    { ...warpedBass(noteAt(0, 2), -5, 0.28), gain: 0.55 },
    { s: 'tomLow', n: 0, speed: 0.7, gain: 1.35, ...fading(0.34) },
    { s: 'kickDeep', n: 0, gain: 0.8, ...fading(0.3) },
  ],
  crusherAnswer: (_, noteAt) => [
    { ...warpedBass(noteAt(1, 2), -7, 0.3), gain: 0.45 },
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.15, ...chopped(0.42), ...hall },
    { s: 'tomLow', n: 0, speed: 0.6, gain: 1.3, ...fading(0.45) },
    { s: 'warDrum', n: 0, speed: 0.85, gain: 1, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(caravan, step), 3), gain: 1.5, ...chopped(0.28) },
    { s: 'marimba', note: noteAt(pickByEighth(caravan, step), 3), gain: 1.4, ...fading(0.3) },
    { ...warpedBass(noteAt(pickByEighth(caravan, step), 2), -5, 0.22), gain: 0.55 },
    { s: 'warDrum', n: 1, gain: 1.2, ...fading(0.4) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(caravan, step), 3), gain: 1.4, ...chopped(0.32), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(caravan, step), 4), gain: 1, ...chopped(0.3), ...hall },
    { s: 'marimba', note: noteAt(pickByEighth(caravan, step), 3), gain: 1.3, ...fading(0.34), ...hall },
    { ...warpedBass(noteAt(pickByEighth(caravan, step), 2), 12, 0.3), gain: 0.48 },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    { s: 'gong', gain: 0.55, ...fading(0.8) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1 },
  ],
}
