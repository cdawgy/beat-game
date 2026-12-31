import { pick } from '../../voiceTools'
import type { EnemyVoices } from '../enemyVoice'

const harpoonTune = [0, 4, 2, 4, 0, 6, 4, 2]
const swordfishTune = [4, 6, 7, 6, 4, 2, 4, 7]
const hornTune = [0, 0, -2, 0, 0, 0, 2, -1]
const secondsBetweenGuns = 0.07

export const voices: EnemyVoices = {
  shooterCall: (step, noteAt) => [
    { s: 'bassPluck', note: noteAt(pick(harpoonTune, step), 2), gain: 1.3 },
    { s: 'whipCrack', n: 1, speed: 1.5, gain: 0.5, lasts: 0.1 },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'whipCrack', n: 0, speed: 1.15, gain: 0.95, lasts: 0.2 },
    { s: 'bassPluck', note: noteAt(pick(harpoonTune, step), 2), gain: 1.4 },
    { s: 'cellosPluck', note: noteAt(pick(harpoonTune, step), 3), gain: 0.9, room: 0.3 },
  ],
  chargerCall: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(pick(swordfishTune, step), 2), gain: 1.2 },
    { s: 'cellosShort', note: noteAt(pick(swordfishTune, step) + 2, 2), wait: 0.055, gain: 1 },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(pick(swordfishTune, step), 2), gain: 1.35, room: 0.2 },
    { s: 'cellosShort', note: noteAt(pick(swordfishTune, step) + 4, 2), wait: 0.05, gain: 1.2 },
    { s: 'cellosShort', note: noteAt(pick(swordfishTune, step) + 7, 2), wait: 0.1, gain: 1.1 },
    { s: 'sideStick', speed: 1.1, gain: 0.8, lasts: 0.1 },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'anvil', n: 1, speed: 0.7, gain: 0.75, lasts: 0.3 },
    { s: 'timpani', note: noteAt(4, 1), gain: 0.9 },
    { s: 'frameDrum', n: 0, speed: 0.7, gain: 0.8, lasts: 0.3 },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'anvil', n: 0, speed: 0.55, gain: 0.95, lasts: 0.5, room: 0.3 },
    { s: 'giantDrum', n: 0, speed: 0.7, gain: 1.05, lasts: 0.55 },
    { s: 'timpani', note: noteAt(0, 1), gain: 1 },
    { s: 'warDrum', n: 0, speed: 0.8, gain: 0.9 },
    { s: 'sbd', decay: 0.5, gain: 0.7, lasts: 0.55 },
  ],
  drifterCall: (step, noteAt) => [{ s: 'ocarina', note: noteAt(pick(swordfishTune, step), 4), attack: 0.01, release: 0.08, lasts: 0.16, gain: 0.9 }],
  drifterAnswer: (step, noteAt) => [
    { s: 'ocarina', note: noteAt(pick(swordfishTune, step), 4), penv: -2, pdecay: 0.12, attack: 0.006, release: 0.1, lasts: 0.24, gain: 1.05, room: 0.3 },
    { s: 'ocarina', note: noteAt(pick(swordfishTune, step) + 2, 4), wait: 0.07, attack: 0.006, release: 0.08, lasts: 0.14, gain: 0.7 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'horns', note: noteAt(pick(hornTune, step >> 1), 2), attack: 0.03, release: 0.2, lasts: 0.42, gain: 1.5, room: 0.4 },
    { s: 'trombones', note: noteAt(pick(hornTune, step >> 1), 1), attack: 0.04, release: 0.2, lasts: 0.42, gain: 1.3 },
    { s: 'cellosLong', note: noteAt(pick(hornTune, step >> 1) + 4, 2), attack: 0.03, release: 0.2, lasts: 0.4, gain: 0.9 },
  ],
  bossAnswer: (step, noteAt) => [
    ...[0, 1, 2].map((gun) => ({ s: 'warDrum', n: gun % 2, speed: 0.95 - gun * 0.1, wait: gun * secondsBetweenGuns, gain: 1.25 - gun * 0.1 })),
    { s: 'giantDrum', n: 0, speed: 0.65, gain: 1.2, lasts: 0.6, room: 0.3 },
    { s: 'timpani', note: noteAt(pick(hornTune, step >> 1), 1), gain: 1.1 },
    { s: 'horns', note: noteAt(pick(hornTune, step >> 1), 2), attack: 0.01, release: 0.15, lasts: 0.3, gain: 1.1 },
    { s: 'white', attack: 0.004, decay: 0.3, sustain: 0, cutoff: 1800, gain: 0.5, lasts: 0.32 },
    { s: 'sbd', decay: 0.5, gain: 0.75, lasts: 0.55 },
  ],
}
