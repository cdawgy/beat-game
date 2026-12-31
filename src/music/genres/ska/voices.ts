import { fading, hall } from '../../voiceTools'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const quillTune = [4, 7, 6, 4, 3, 4, 2, 0]
const hoofTune = [0, 0, 4, 0, 3, 4, 6, 4]
const clerkTune = [0, -1, 0, 2, -2, -1, -3, 0]
const short = (seconds: number) => ({ attack: 0.008, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'snarePop', n: 0, speed: 1.2, gain: 0.8, ...fading(0.1) },
    { s: 'saxophone', note: noteAt(pickByEighth(hoofTune, step), 3), gain: 1, ...short(0.13) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'snarePop', n: 1, gain: 1.15, ...fading(0.24), ...hall },
    { s: 'snarePop', n: 0, speed: 0.85, wait: 0.06, gain: 0.7, ...fading(0.16) },
    { s: 'saxophone', note: noteAt(pickByEighth(hoofTune, step), 3), gain: 1.5, ...short(0.28), ...hall },
    { s: 'saxophone', note: noteAt(pickByEighth(hoofTune, step) - 3, 3), gain: 1, ...short(0.28), ...hall },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'piano', note: noteAt(pickByEighth(quillTune, step), 4), gain: 1.1, ...fading(0.16) },
    { s: 'sideStick', speed: 1.2, gain: 0.7, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'piano', note: noteAt(pickByEighth(quillTune, step), 4), gain: 1.5, ...fading(0.3), ...hall },
    { s: 'piano', note: noteAt(pickByEighth(quillTune, step) - 2, 4), gain: 1, wait: 0.025, ...fading(0.28), ...hall },
    { s: 'sideStick', gain: 1.3, ...fading(0.1) },
  ],
  drifterCall: () => [{ s: 'whipCrack', n: 0, speed: 1.4, gain: 0.45, ...fading(0.08) }],
  drifterAnswer: () => [
    { s: 'whipCrack', n: 1, gain: 0.95, ...fading(0.3), ...hall },
    { s: 'whipCrack', n: 0, speed: 0.8, wait: 0.07, gain: 0.5, ...fading(0.18) },
  ],
  crusherCall: (step, noteAt) => [
    { s: 'trombonesShort', note: noteAt(pickByEighth(clerkTune, step), 2), gain: 1.2, ...short(0.24) },
    { s: 'tomLow', n: 0, speed: 0.8, gain: 1, ...fading(0.25) },
  ],
  crusherAnswer: (step, noteAt) => [
    { s: 'trombonesShort', note: noteAt(pickByEighth(clerkTune, step), 2), gain: 1.6, ...short(0.45), ...hall },
    { s: 'trombonesShort', note: noteAt(pickByEighth(clerkTune, step) + 4, 2), gain: 1, ...short(0.4) },
    { s: 'tomLow', n: 1, speed: 0.65, gain: 1.35, ...fading(0.5), ...hall },
    { s: 'sine', note: noteAt(pickByEighth(clerkTune, step), 2), gain: 0.8, ...short(0.4) },
  ],
  bossCall: (step) => [
    { s: 'anvil', n: 1, speed: step % 4 ? 1.15 : 0.95, gain: 0.3, ...fading(0.16) },
    { s: 'fieldSnare', n: 0, speed: 1.15, gain: 0.7, ...fading(0.12) },
  ],
  bossAnswer: (step) => [
    { s: 'anvil', n: 0, speed: step % 4 ? 0.9 : 0.75, gain: 0.55, ...fading(0.4), ...hall },
    { s: 'fieldSnare', n: 1, gain: 1.2, ...fading(0.3), ...hall },
    { s: 'fieldSnare', n: 0, speed: 0.9, wait: 0.05, gain: 0.7, ...fading(0.18) },
    { s: 'giantDrum', n: 0, speed: 0.85, gain: 1.4, ...fading(0.6) },
  ],
}
