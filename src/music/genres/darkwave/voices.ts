import { fading, hall } from '../../voiceTools'
import { reese, subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const crowTune = [4, 7, 4, 5, 9, 7, 5, 4]
const shepherdTune = [0, 4, 2, 5, 4, 2, 1, 0]
const bounding = (step: number) => (step % 8 ? 0 : -3)
const held = (seconds: number) => ({ attack: 0.005, release: 0.08, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'bassPluck', note: noteAt(bounding(step), 2), gain: 1.5, ...fading(0.2) },
    { s: 'sawtooth', note: noteAt(bounding(step), 2), cutoff: 900, gain: 0.55, ...fading(0.14) },
    { s: 'snarePop', n: 0, gain: 0.85, ...fading(0.12) },
    { s: 'logDrum', n: 1, speed: 0.9, gain: 0.8, ...fading(0.12) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'bassPluck', note: noteAt(bounding(step), 2), gain: 1.5, ...fading(0.3), ...hall },
    { s: 'cellosShort', note: noteAt(bounding(step), 2), gain: 1.2, ...hall },
    { ...reese(noteAt(bounding(step), 2), 900, 0.2), gain: 0.5 },
    { s: 'snarePop', n: 1, gain: 1, ...fading(0.24) },
    { s: 'tomLow', n: 0, gain: 0.9, ...fading(0.3) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'recorder', note: noteAt(pickByEighth(crowTune, step), 4), gain: 1.5, ...held(0.18) },
    { s: 'woodblock', n: 0, speed: 1.4, gain: 0.9, ...fading(0.08) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'recorder', note: noteAt(pickByEighth(crowTune, step), 4), gain: 1.5, ...held(0.26), ...hall },
    { s: 'handChimes', note: noteAt(pickByEighth(crowTune, step), 4), gain: 1.4, ...fading(0.3), ...hall },
    { s: 'woodblock', n: 1, speed: 1.2, gain: 1, ...fading(0.1) },
    { s: 'rimClick', n: 0, speed: 1.3, gain: 1.1, ...fading(0.08) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'cellosShort', note: noteAt(0, 2), gain: 1.4, ...fading(0.35) },
    { ...warpedBass(noteAt(0, 2), -5, 0.28), gain: 0.5 },
    { s: 'logDrum', n: 0, speed: 0.6, gain: 1, ...fading(0.3) },
    { s: 'tomLow', n: 1, speed: 0.7, gain: 1.2, ...fading(0.35) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'cellosShort', note: noteAt(0, 2), gain: 1.4, ...fading(0.45), ...hall },
    { s: 'logDrum', n: 1, speed: 0.5, gain: 1, ...fading(0.4) },
    { s: 'warDrum', n: 0, speed: 0.85, gain: 1.05, ...fading(0.6) },
    { s: 'giantDrum', n: 1, speed: 0.8, gain: 0.7, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(shepherdTune, step), 3), gain: 1.6, ...held(0.26) },
    { s: 'violinsShort', note: noteAt(pickByEighth(shepherdTune, step), 4), gain: 1.2, ...fading(0.26) },
    { s: 'bassPluck', note: noteAt(pickByEighth(shepherdTune, step), 2), gain: 1.1, ...fading(0.26) },
    { s: 'warDrum', n: 1, gain: 1.2, ...fading(0.4) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(shepherdTune, step), 3), gain: 1.6, ...held(0.34), ...hall },
    { s: 'violinsShort', note: noteAt(pickByEighth(shepherdTune, step), 4), gain: 1.2, ...fading(0.3), ...hall },
    { s: 'recorder', note: noteAt(pickByEighth(shepherdTune, step), 4), gain: 1.1, ...held(0.3) },
    { ...warpedBass(noteAt(pickByEighth(shepherdTune, step), 2), 12, 0.3), gain: 0.5 },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    { s: 'snarePop', n: 0, speed: 0.7, gain: 0.8, ...fading(0.3) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
