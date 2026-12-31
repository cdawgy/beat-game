import { fading, hall } from '../../voiceTools'
import { organBass, subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'
import { fallingStarVoice } from '../fallingStarVoice'

const rivetTune = [7, 9, 7, 11, 9, 14, 11, 9]
const hammerTune = [0, 0, 4, 0, 6, 4, 2, 0]
const jolting = (step: number) => (step % 8 ? 0 : 7)
const held = (seconds: number) => ({ attack: 0.004, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  ...fallingStarVoice,
  chargerCall: (step, noteAt) => [
    { s: 'piano', note: noteAt(jolting(step), 3), gain: 1.3, ...fading(0.18) },
    { ...organBass(noteAt(jolting(step), 2), 0.1), gain: 1.4 },
    { s: 'brakeDrum', n: 1, speed: 1.1, gain: 0.55, ...fading(0.1) },
    { s: 'tomHigh', n: 0, gain: 0.9, ...fading(0.14) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'piano', note: noteAt(jolting(step), 3), gain: 1.3, ...fading(0.26), ...hall },
    { s: 'piano', note: noteAt(jolting(step) + 4, 3), gain: 1.05, ...fading(0.26), ...hall },
    { ...organBass(noteAt(jolting(step), 2), 0.2), gain: 1.25 },
    { s: 'tomLow', n: 0, speed: 1.1, gain: 1.05, ...fading(0.28) },
    { s: 'clapWide', n: 0, gain: 0.8, ...fading(0.2) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'glockenspiel', note: noteAt(pickByEighth(rivetTune, step), 4), gain: 1.3, ...fading(0.16) },
    { s: 'anvil', n: 1, speed: 1.6, gain: 0.45, ...fading(0.08) },
    { s: 'cowbell', n: 1, speed: 1.3, gain: 0.55, ...fading(0.08) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'glockenspiel', note: noteAt(pickByEighth(rivetTune, step), 4), gain: 1.25, ...fading(0.3), ...hall },
    { s: 'violinsPluck', note: noteAt(pickByEighth(rivetTune, step), 4), gain: 1.4, ...fading(0.25), ...hall },
    { s: 'anvil', n: 1, speed: 1.4, gain: 0.55, ...fading(0.18) },
    { s: 'clapWide', n: 1, speed: 1.4, gain: 0.7, ...fading(0.12) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.2, ...held(0.3) },
    { ...warpedBass(noteAt(0, 2), -5, 0.26), gain: 0.5 },
    { s: 'kickHard', n: 0, speed: 0.8, gain: 0.75, ...fading(0.3) },
    { s: 'anvil', n: 0, speed: 0.55, gain: 0.55, ...fading(0.3) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.1, ...held(0.42), ...hall },
    { ...warpedBass(noteAt(0, 2), 12, 0.38), gain: 0.42 },
    { s: 'giantDrum', n: 0, speed: 0.75, gain: 0.85, ...fading(0.5) },
    { s: 'anvil', n: 0, speed: 0.45, gain: 0.6, ...fading(0.5) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'piano', note: noteAt(pickByEighth(hammerTune, step), 3), gain: 1.4, ...fading(0.26) },
    { s: 'violinsShort', note: noteAt(pickByEighth(hammerTune, step), 4), gain: 1.3, ...held(0.22) },
    { ...warpedBass(noteAt(pickByEighth(hammerTune, step), 2), -5, 0.22), gain: 0.55 },
    { s: 'anvil', n: 1, speed: 0.8, gain: 0.55, ...fading(0.3) },
    { s: 'warDrum', n: 1, gain: 1.1, ...fading(0.4) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'piano', note: noteAt(pickByEighth(hammerTune, step), 3), gain: 1.4, ...fading(0.3), ...hall },
    { s: 'violinsShort', note: noteAt(pickByEighth(hammerTune, step), 4), gain: 1.25, ...held(0.28), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(hammerTune, step), 3), gain: 1.3, ...held(0.3) },
    { ...warpedBass(noteAt(pickByEighth(hammerTune, step), 2), 12, 0.28), gain: 0.5 },
    { s: 'anvil', n: 0, speed: 0.7, gain: 0.6, ...fading(0.45) },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.15, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
