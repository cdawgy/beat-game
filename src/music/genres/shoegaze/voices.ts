import { fading, hall } from '../../voiceTools'
import { reese, subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const mothTune = [4, 6, 7, 4, 9, 7, 6, 4]
const lullTune = [4, 2, 0, 2, 4, 6, 4, 2]
const trotting = (step: number) => (step % 8 ? 0 : -3)
const held = (seconds: number) => ({ attack: 0.01, release: 0.12, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'fmKeys', note: noteAt(trotting(step), 3), gain: 1.4, ...fading(0.2) },
    { s: 'bassPluck', note: noteAt(trotting(step), 2), gain: 1.4, ...fading(0.2) },
    { s: 'snareSoft', n: 0, gain: 1, ...fading(0.12) },
    { s: 'tomHigh', n: 0, speed: 0.9, gain: 0.7, ...fading(0.14) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'fmKeys', note: noteAt(trotting(step), 3), gain: 1.3, ...fading(0.34), ...hall },
    { s: 'fmKeys', note: noteAt(trotting(step) + 2, 3), gain: 1.1, ...fading(0.34), ...hall },
    { ...reese(noteAt(trotting(step), 2), 700, 0.22), gain: 0.55 },
    { s: 'snareSoft', n: 1, gain: 1.2, ...fading(0.24) },
    { s: 'tomLow', n: 0, gain: 0.9, ...fading(0.3) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'vibraphone', note: noteAt(pickByEighth(mothTune, step), 4), gain: 2.1, ...fading(0.22) },
    { s: 'shaker', n: 0, gain: 0.8, ...fading(0.1) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'vibraphone', note: noteAt(pickByEighth(mothTune, step), 4), gain: 1.8, ...fading(0.35), ...hall },
    { s: 'handChimes', note: noteAt(pickByEighth(mothTune, step), 4), gain: 1.6, ...fading(0.35), ...hall },
    { s: 'shaker', n: 1, gain: 0.9, ...fading(0.14) },
    { s: 'rimClick', n: 0, speed: 1.3, gain: 1.1, ...fading(0.08) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'cellosLong', note: noteAt(0, 2), gain: 1.5, ...held(0.32) },
    { ...warpedBass(noteAt(0, 2), -4, 0.28), gain: 0.5 },
    { s: 'kickDeep', n: 0, speed: 0.8, gain: 0.85, ...fading(0.34) },
    { s: 'frameDrum', n: 0, speed: 0.6, gain: 1.1, ...fading(0.34) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'cellosLong', note: noteAt(0, 2), gain: 1.4, ...held(0.45), ...hall },
    { s: 'kickDeep', n: 1, speed: 0.7, gain: 0.85, ...fading(0.4) },
    { s: 'warDrum', n: 0, speed: 0.75, gain: 1, ...fading(0.6) },
    { s: 'frameDrum', n: 1, speed: 0.55, gain: 1, ...fading(0.4), ...hall },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(lullTune, step), 3), gain: 1.6, ...held(0.3) },
    { s: 'violinsLong', note: noteAt(pickByEighth(lullTune, step), 4), gain: 1.2, ...held(0.3) },
    { s: 'bassPluck', note: noteAt(pickByEighth(lullTune, step), 2), gain: 1.1, ...fading(0.26) },
    { s: 'warDrum', n: 1, gain: 1.1, ...fading(0.4) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(lullTune, step), 3), gain: 1.6, ...held(0.4), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(lullTune, step) + 2, 3), gain: 1.2, ...held(0.4), ...hall },
    { s: 'violinsLong', note: noteAt(pickByEighth(lullTune, step), 4), gain: 1.2, ...held(0.36) },
    { ...reese(noteAt(pickByEighth(lullTune, step), 2), 900, 0.3), gain: 0.55 },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    { s: 'crash', n: 1, gain: 0.45, ...fading(0.5) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
