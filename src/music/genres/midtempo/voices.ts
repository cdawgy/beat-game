import { fading, hall } from '../../voiceTools'
import { reese, subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'
import { fallingStarVoice } from '../fallingStarVoice'

const boltTune = [0, 4, 1, 7, 4, 3, 1, 4]
const roarTune = [0, 1, 0, 3, 4, 3, 1, 0]
const rooting = (step: number) => (step % 8 ? 0 : 1)
const bowed = (seconds: number) => ({ attack: 0.004, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  ...fallingStarVoice,
  chargerCall: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(rooting(step), 2), gain: 1.3, ...fading(0.2) },
    { ...warpedBass(noteAt(rooting(step), 2), -5, 0.16), gain: 0.5 },
    { s: 'tomHigh', n: 0, speed: 0.8, gain: 0.95, ...fading(0.16) },
    { s: 'snareDub', n: 0, speed: 1.2, gain: 0.7, ...fading(0.12) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(rooting(step), 2), gain: 1.3, ...fading(0.3), ...hall },
    { s: 'cellosShort', note: noteAt(rooting(step) + 4, 2), gain: 1, ...fading(0.3), ...hall },
    { ...warpedBass(noteAt(rooting(step), 2), 7, 0.24), gain: 0.5 },
    { s: 'tomLow', n: 0, gain: 1.1, ...fading(0.3) },
    { s: 'snareDub', n: 1, gain: 0.85, ...fading(0.24) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'harp', note: noteAt(pickByEighth(boltTune, step), 4), gain: 1.9, ...fading(0.18) },
    { s: 'rimClick', n: 0, speed: 1.4, gain: 1.1, ...fading(0.06) },
    { s: 'woodblock', n: 0, speed: 1.2, gain: 0.7, ...fading(0.08) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'harp', note: noteAt(pickByEighth(boltTune, step), 4), gain: 1.7, ...fading(0.3), ...hall },
    { s: 'violinsPluck', note: noteAt(pickByEighth(boltTune, step), 4), gain: 1.3, ...fading(0.3), ...hall },
    { s: 'whipCrack', n: 0, speed: 1.2, gain: 0.8, ...fading(0.18) },
    { s: 'woodblock', n: 1, speed: 1.1, gain: 0.8, ...fading(0.1) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'didgeridoo', note: noteAt(0, 1), gain: 1.25, ...bowed(0.3) },
    { ...reese(noteAt(0, 2), 320, 0.26), gain: 0.5 },
    { s: 'kickDeep', n: 0, speed: 0.85, gain: 0.9, ...fading(0.3) },
    { s: 'anvil', n: 0, speed: 0.6, gain: 0.45, ...fading(0.25) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'didgeridoo', note: noteAt(0, 1), gain: 1.2, ...bowed(0.45), ...hall },
    { ...warpedBass(noteAt(0, 2), 12, 0.38), gain: 0.42 },
    { s: 'giantDrum', n: 0, speed: 0.75, gain: 0.9, ...fading(0.55) },
    { s: 'brakeDrum', n: 0, speed: 0.6, gain: 0.45, ...fading(0.3) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(roarTune, step), 3), gain: 1.6, ...bowed(0.26) },
    { s: 'cellosShort', note: noteAt(pickByEighth(roarTune, step), 2), gain: 1.2, ...bowed(0.24) },
    { ...warpedBass(noteAt(pickByEighth(roarTune, step), 2), -7, 0.22), gain: 0.55 },
    { s: 'warDrum', n: 1, gain: 1.2, ...fading(0.4) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(roarTune, step), 3), gain: 1.65, ...bowed(0.3), ...hall },
    { s: 'cellosShort', note: noteAt(pickByEighth(roarTune, step), 2), gain: 1.2, ...bowed(0.3), ...hall },
    { s: 'violinsShort', note: noteAt(pickByEighth(roarTune, step), 4), gain: 1.1, ...fading(0.3) },
    { ...warpedBass(noteAt(pickByEighth(roarTune, step), 2), 12, 0.3), gain: 0.5 },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    { s: 'anvil', n: 1, speed: 0.7, gain: 0.5, ...fading(0.35) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
