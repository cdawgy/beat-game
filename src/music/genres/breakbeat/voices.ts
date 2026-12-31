import { pick } from '../../voiceTools'
import type { EnemyVoices } from '../enemyVoice'

const gargoyleTune = [4, 7, 6, 9, 7, 4, 6, 2]
const stairTune = [0, 2, 4, 5, 4, 2, 1, 0]
const secondsBetweenKnocks = 0.055
const knocksInRun = [7, 4, 2, 0]

export const voices: EnemyVoices = {
  shooterCall: (step, noteAt) => [
    { s: 'woodblock', n: 1, speed: 1.25, gain: 0.85, lasts: 0.1 },
    { s: 'violinsPluck', note: noteAt(pick(gargoyleTune, step), 4), gain: 1.2 },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'woodblock', n: 0, speed: 1, gain: 0.95, lasts: 0.12 },
    { s: 'violinsPluck', note: noteAt(pick(gargoyleTune, step), 4), gain: 1.35, room: 0.3 },
    { s: 'cellosPluck', note: noteAt(pick(gargoyleTune, step), 3), gain: 0.9 },
  ],
  chargerCall: (step) => [
    { s: 'tomHigh', n: 0, speed: step % 8 ? 1.15 : 1, gain: 0.95, lasts: 0.18 },
    { s: 'tomHigh', n: 1, speed: 0.95, wait: 0.06, gain: 0.7, lasts: 0.16 },
  ],
  chargerAnswer: () => [
    { s: 'tomLow', n: 0, speed: 1.1, gain: 1.15, lasts: 0.28 },
    { s: 'tomLow', n: 1, speed: 0.88, wait: 0.065, gain: 1, lasts: 0.3 },
    { s: 'tomHigh', n: 0, speed: 0.9, gain: 0.8, lasts: 0.18 },
    { s: 'warDrumMuted', n: 0, speed: 1.1, gain: 0.8 },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'didgeridoo', note: noteAt(0, 1), attack: 0.004, release: 0.08, lasts: 0.32, gain: 1.25 },
    { s: 'giantDrum', n: 1, speed: 0.85, gain: 0.9, lasts: 0.35 },
    { s: 'logDrum', n: 1, speed: 0.6, gain: 0.7, lasts: 0.25 },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'giantDrum', n: 0, speed: 0.7, gain: 1.1, lasts: 0.6 },
    { s: 'didgeridoo', note: noteAt(0, 1), attack: 0.004, release: 0.12, lasts: 0.45, gain: 1.1 },
    { s: 'warDrum', n: 0, speed: 0.8, gain: 0.95, room: 0.3 },
    { s: 'timpani', note: noteAt(0, 1), gain: 0.85 },
    { s: 'sbd', decay: 0.5, gain: 0.7, lasts: 0.55 },
  ],
  drifterCall: () => [{ s: 'cymbalScrape', speed: 1.3, attack: 0.01, release: 0.1, lasts: 0.22, gain: 0.7 }],
  drifterAnswer: () => [
    { s: 'cymbalScrape', speed: 0.95, release: 0.15, lasts: 0.4, gain: 0.9 },
    { s: 'fingerCymbal', speed: 0.8, release: 0.15, lasts: 0.15, gain: 0.35 },
  ],
  bossCall: (step, noteAt) => [
    ...knocksInRun.map((degree, index) => ({ s: 'marimba', note: noteAt(pick(stairTune, step >> 1) + degree, 2), wait: index * secondsBetweenKnocks, gain: 1.15, lasts: 0.14 })),
    ...knocksInRun.map((_, index) => ({ s: 'woodblock', n: index % 2, speed: 0.75 - index * 0.07, wait: index * secondsBetweenKnocks, gain: 0.95, lasts: 0.1 })),
    { s: 'drumRim', n: 1, speed: 0.6, gain: 0.8, lasts: 0.12 },
    { s: 'logDrum', n: 0, speed: 0.7, wait: secondsBetweenKnocks * 2, gain: 0.8, lasts: 0.2 },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'giantDrum', n: 0, speed: 0.6, gain: 1.3, lasts: 0.7, room: 0.3 },
    { s: 'warDrum', n: 0, speed: 0.75, gain: 1.2 },
    { s: 'timpani', note: noteAt(pick(stairTune, step >> 1), 1), gain: 1.1 },
    { s: 'marimba', note: noteAt(pick(stairTune, step >> 1), 2), gain: 1.2, lasts: 0.3 },
    { s: 'cellosShort', note: noteAt(pick(stairTune, step >> 1), 2), gain: 1.1 },
    { s: 'sbd', decay: 0.55, gain: 0.75, lasts: 0.6 },
  ],
}
