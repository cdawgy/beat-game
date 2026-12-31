import { fading, hall } from '../../voiceTools'
import { organBass, subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'
import { fallingStarVoice } from '../fallingStarVoice'

const flameTune = [7, 4, 9, 7, 11, 9, 7, 4]
const courtTune = [0, 0, 2, 4, 5, 4, 2, 4]
const waltzing = (step: number) => (step % 8 ? 0 : -3)
const held = (seconds: number) => ({ attack: 0.004, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  ...fallingStarVoice,
  chargerCall: (step, noteAt) => [
    { s: 'piano', note: noteAt(waltzing(step), 3), gain: 1.3, ...fading(0.18) },
    { s: 'piano', note: noteAt(waltzing(step) + 4, 3), gain: 1, ...fading(0.18) },
    { ...organBass(noteAt(waltzing(step), 2), 0.1), gain: 1.5 },
    { s: 'snarePop', n: 0, speed: 0.9, gain: 0.8, ...fading(0.12) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'piano', note: noteAt(waltzing(step), 3), gain: 1.3, ...fading(0.26), ...hall },
    { s: 'piano', note: noteAt(waltzing(step) + 4, 3), gain: 1.15, ...fading(0.26), ...hall },
    { ...organBass(noteAt(waltzing(step), 2), 0.2), gain: 1.3 },
    { s: 'snarePop', n: 1, gain: 0.9, ...fading(0.22) },
    { s: 'tomLow', n: 0, speed: 1.1, gain: 0.9, ...fading(0.26) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'handChimes', note: noteAt(pickByEighth(flameTune, step), 4), gain: 1.25, ...fading(0.18) },
    { s: 'violinsPluck', note: noteAt(pickByEighth(flameTune, step), 4), gain: 1.3, ...fading(0.16) },
    { s: 'fingerCymbal', speed: 1.2, gain: 0.55, ...fading(0.08) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'handChimes', note: noteAt(pickByEighth(flameTune, step), 4), gain: 1.2, ...fading(0.3), ...hall },
    { s: 'violinsPluck', note: noteAt(pickByEighth(flameTune, step), 4), gain: 1.4, ...fading(0.28), ...hall },
    { s: 'glockenspiel', note: noteAt(pickByEighth(flameTune, step), 4), gain: 0.9, ...fading(0.3) },
    { s: 'clapWide', n: 1, speed: 1.4, gain: 0.75, ...fading(0.12) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.25, ...held(0.3) },
    { ...warpedBass(noteAt(0, 2), -5, 0.26), gain: 0.48 },
    { s: 'kickHard', n: 0, speed: 0.8, gain: 0.75, ...fading(0.3) },
    { s: 'tubularBells', note: noteAt(0, 3), gain: 0.8, ...fading(0.35) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.15, ...held(0.42), ...hall },
    { ...warpedBass(noteAt(0, 2), 12, 0.38), gain: 0.4 },
    { s: 'giantDrum', n: 0, speed: 0.8, gain: 0.85, ...fading(0.5) },
    { s: 'tubularBells', note: noteAt(0, 3), gain: 1, ...fading(0.55), ...hall },
    { s: 'crash', n: 0, gain: 0.4, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(courtTune, step), 3), gain: 1.55, ...held(0.26) },
    { s: 'piano', note: noteAt(pickByEighth(courtTune, step), 4), gain: 1.3, ...fading(0.24) },
    { ...warpedBass(noteAt(pickByEighth(courtTune, step), 2), -5, 0.22), gain: 0.55 },
    { s: 'warDrum', n: 1, gain: 1.15, ...fading(0.4) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(courtTune, step), 3), gain: 1.6, ...held(0.32), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(courtTune, step), 4), gain: 1.1, ...held(0.3), ...hall },
    { s: 'piano', note: noteAt(pickByEighth(courtTune, step), 4), gain: 1.3, ...fading(0.3) },
    { ...warpedBass(noteAt(pickByEighth(courtTune, step), 2), 12, 0.28), gain: 0.5 },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    { s: 'crash', n: 1, gain: 0.45, ...fading(0.45) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
