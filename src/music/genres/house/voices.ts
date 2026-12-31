import { pick } from '../../voiceTools'
import type { EnemyVoices } from '../enemyVoice'

const slingTune = [4, 7, 6, 9, 7, 11, 10, 9]
const chantTune = [0, 2, 0, 4, 3, 0, 2, 6]
const ramming = (step: number) => (step % 8 ? 0 : -3)
const chanting = (step: number) => pick(chantTune, step >> 1)

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(ramming(step), 2), penv: -3, pattack: 0.05, gain: 1.15 },
    { s: 'tomHigh', n: 0, speed: step % 8 ? 1.15 : 0.95, gain: 0.95, lasts: 0.2 },
    { s: 'conga', n: 1, speed: 0.9, gain: 0.7, lasts: 0.15 },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(ramming(step), 2), gain: 1.3, room: 0.2 },
    { s: 'tomLow', n: 0, speed: 1.1, gain: 1.1, lasts: 0.3 },
    { s: 'warDrum', n: 1, speed: 1.2, gain: 1.05 },
    { s: 'fieldSnare', n: 2, gain: 0.8 },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'violinsPluck', note: noteAt(pick(slingTune, step), 4), gain: 1.37 },
    { s: 'logDrum', n: 0, speed: 1.7, gain: 0.95 },
    { s: 'fingerCymbal', speed: 1, release: 0.15, lasts: 0.12, gain: 0.53 },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'violinsPluck', note: noteAt(pick(slingTune, step), 4), gain: 1.4, room: 0.3 },
    { s: 'violinsShort', note: noteAt(pick(slingTune, step), 4), gain: 1.1 },
    { s: 'whipCrack', n: 0, speed: 1.1, gain: 1 },
    { s: 'logDrum', n: 1, speed: 1.4, gain: 0.8 },
    { s: 'white', attack: 0.004, decay: 0.16, sustain: 0, gain: 0.5, lasts: 0.18 },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'didgeridoo', note: noteAt(0, 1), attack: 0.004, release: 0.08, lasts: 0.3, gain: 1.2 },
    { s: 'timpani', note: noteAt(4, 1), gain: 1.05 },
    { s: 'giantDrum', n: 1, speed: 0.8, gain: 0.9, lasts: 0.35 },
    { s: 'logDrum', n: 1, speed: 0.6, gain: 0.8, lasts: 0.25 },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'timpani', note: noteAt(0, 1), gain: 0.95 },
    { s: 'giantDrum', n: 0, speed: 0.7, gain: 0.8, lasts: 0.5 },
    { s: 'warDrum', n: 0, speed: 0.85, gain: 0.95, room: 0.3 },
    { s: 'brakeDrum', n: 1, speed: 0.6, gain: 0.45 },
    { s: 'sbd', decay: 0.5, gain: 0.75, lasts: 0.55 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(chanting(step), 3), attack: 0.006, release: 0.12, lasts: 0.26, gain: 1.55 },
    { s: 'ocarina', note: noteAt(chanting(step), 4), attack: 0.004, release: 0.05, lasts: 0.24, gain: 1.4 },
    { s: 'violinsPluck', note: noteAt(chanting(step), 4), gain: 0.88 },
    { s: 'timpani', note: noteAt(0, 2), gain: 1.04 },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(chanting(step), 3), attack: 0.004, release: 0.15, lasts: 0.3, gain: 1.64, room: 0.3 },
    { s: 'ocarina', note: noteAt(chanting(step), 4), attack: 0.004, release: 0.08, lasts: 0.3, gain: 1.3 },
    { s: 'cellosShort', note: noteAt(chanting(step), 2), gain: 1.24 },
    { s: 'warDrum', n: 0, gain: 1.28 },
    { s: 'sbd', decay: 0.4, gain: 0.66, lasts: 0.45 },
    { s: 'handClap', n: 0, gain: 1.18, lasts: 0.3 },
  ],
}
