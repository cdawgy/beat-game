import { fading, hall } from '../../voiceTools'
import { organBass, subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const icicleTune = [7, 9, 11, 9, 7, 4, 9, 6]
const elkTune = [0, 4, 3, 4, 6, 4, 2, 1]
const plucked = (seconds: number) => ({ attack: 0.002, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: () => [
    { s: 'snareSteel', n: 0, speed: 1.2, gain: 0.5, ...fading(0.1) },
    { s: 'tomHigh', n: 0, speed: 1.1, gain: 0.6, ...fading(0.14) },
  ],
  chargerAnswer: () => [
    { s: 'snareSteel', n: 0, gain: 1.1, ...fading(0.35), ...hall },
    { s: 'tomHigh', n: 0, speed: 0.9, gain: 1.4, ...fading(0.3), ...hall },
    { s: 'tomHigh', n: 1, speed: 0.75, wait: 0.07, gain: 0.8, ...fading(0.2) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'fmKeys', note: noteAt(pickByEighth(icicleTune, step), 3), gain: 0.6, ...plucked(0.1) },
    { s: 'triangle', n: 0, speed: 1.3, gain: 0.3, ...fading(0.1) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'fmKeys', note: noteAt(pickByEighth(icicleTune, step), 3), gain: 1.4, ...plucked(0.35), ...hall },
    { s: 'fmKeys', note: noteAt(pickByEighth(icicleTune, step) - 2, 3), gain: 0.8, wait: 0.03, ...plucked(0.3) },
    { s: 'triangle', n: 0, gain: 0.8, ...fading(0.3), ...hall },
  ],
  crusherCall: (_, noteAt) => [
    { ...organBass(noteAt(0, 1), 0.22), gain: 0.7 },
    { s: 'kickDeep', n: 0, speed: 0.9, gain: 0.55, ...fading(0.2) },
  ],
  crusherAnswer: (_, noteAt) => [
    { ...organBass(noteAt(0, 1), 0.45), gain: 1.3 },
    { s: 'kickDeep', n: 0, speed: 0.75, gain: 1.4, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 0.95 },
  ],
  drifterCall: () => [{ s: 'fingerCymbal', speed: 1.3, gain: 0.3, ...fading(0.2) }],
  drifterAnswer: () => [
    { s: 'fingerCymbal', gain: 0.9, ...fading(0.6), ...hall },
    { s: 'fingerCymbal', speed: 0.8, wait: 0.06, gain: 0.5, ...fading(0.4) },
  ],
  bossCall: (step, noteAt) => [
    { s: 'fmKeys', note: noteAt(pickByEighth(elkTune, step), 3), gain: 0.65, ...plucked(0.2) },
    { s: 'tomLow', n: 0, gain: 0.5, ...fading(0.18) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'fmKeys', note: noteAt(pickByEighth(elkTune, step), 3), gain: 1.35, ...plucked(0.45), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(elkTune, step), 3), gain: 1.1, attack: 0.03, release: 0.12, lasts: 0.45, ...hall },
    { s: 'tomLow', n: 1, speed: 0.85, gain: 1.2, ...fading(0.4) },
    { s: 'kickHard', n: 0, gain: 1.1, ...fading(0.35) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
