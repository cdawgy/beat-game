import { pick } from '../../voiceTools'
import type { EnemyVoices } from '../enemyVoice'

const archerTune = [4, 7, 9, 7, 11, 9, 7, 4]
const lionTune = [0, 2, 4, 2, 0, 4, 5, 4]
const hymn = [0, 4, 2, 5, 4, 7, 5, 4]

export const voices: EnemyVoices = {
  shooterCall: (step, noteAt) => [{ s: 'harp', note: noteAt(pick(archerTune, step), 4), gain: 1.2 }],
  shooterAnswer: (step, noteAt) => [
    { s: 'harp', note: noteAt(pick(archerTune, step), 4), gain: 1.35, room: 0.3 },
    { s: 'harp', note: noteAt(pick(archerTune, step) + 2, 4), wait: 0.04, gain: 1 },
    { s: 'harp', note: noteAt(pick(archerTune, step) + 4, 4), wait: 0.08, gain: 0.9 },
  ],
  chargerCall: (step, noteAt) => [
    { s: 'handClap', n: 0, speed: 1.15, gain: 0.95, lasts: 0.15 },
    { s: 'violinsShort', note: noteAt(pick(lionTune, step), 4), gain: 1 },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'clapWide', n: 0, speed: 1.1, gain: 1.1, lasts: 0.2 },
    { s: 'handClap', n: 1, speed: 1.2, wait: 0.045, gain: 0.8, lasts: 0.14 },
    { s: 'violinsShort', note: noteAt(pick(lionTune, step), 4), gain: 1.25, room: 0.2 },
    { s: 'violinsShort', note: noteAt(pick(lionTune, step) + 2, 4), gain: 1 },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'trumpetsShort', note: noteAt(4, 3), gain: 1.1 },
    { s: 'warDrum', n: 1, speed: 0.9, gain: 0.85, lasts: 0.3 },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'trumpets', note: noteAt(0, 3), attack: 0.006, release: 0.15, lasts: 0.4, gain: 1.3, room: 0.3 },
    { s: 'trumpets', note: noteAt(4, 3), attack: 0.006, release: 0.15, lasts: 0.4, gain: 1.1 },
    { s: 'giantDrum', n: 0, speed: 0.75, gain: 1.1, lasts: 0.55 },
    { s: 'warDrum', n: 0, speed: 0.85, gain: 1 },
    { s: 'sbd', decay: 0.5, gain: 0.7, lasts: 0.55 },
  ],
  drifterCall: () => [{ s: 'bellTree', speed: 1.5, attack: 0.005, release: 0.12, lasts: 0.2, gain: 0.6 }],
  drifterAnswer: (step, noteAt) => [
    { s: 'bellTree', speed: 1.1, release: 0.3, lasts: 0.5, gain: 0.85, room: 0.3 },
    { s: 'glockenspiel', note: noteAt(pick(archerTune, step), 5), gain: 0.4 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pick(hymn, step >> 1), 3), attack: 0.006, release: 0.15, lasts: 0.3, gain: 1.5, room: 0.4 },
    { s: 'choir', note: noteAt(pick(hymn, step >> 1) + 2, 3), attack: 0.006, release: 0.15, lasts: 0.3, gain: 1.2 },
    { s: 'handChimes', note: noteAt(pick(hymn, step >> 1), 4), gain: 1.1 },
    { s: 'tubularBells', note: noteAt(pick(hymn, step >> 1), 3), gain: 0.9, lasts: 0.5 },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pick(hymn, step >> 1), 3), attack: 0.004, release: 0.2, lasts: 0.4, gain: 1.65, room: 0.4 },
    { s: 'choir', note: noteAt(pick(hymn, step >> 1) + 2, 3), attack: 0.004, release: 0.2, lasts: 0.4, gain: 1.3 },
    { s: 'choir', note: noteAt(pick(hymn, step >> 1) + 4, 3), attack: 0.004, release: 0.2, lasts: 0.4, gain: 1.3 },
    { s: 'tubularBells', note: noteAt(pick(hymn, step >> 1), 3), gain: 1.3, lasts: 0.8 },
    { s: 'handChimes', note: noteAt(pick(hymn, step >> 1) + 7, 4), gain: 1 },
    { s: 'trumpetsShort', note: noteAt(pick(hymn, step >> 1), 3), gain: 1.1 },
    { s: 'trumpetsShort', note: noteAt(pick(hymn, step >> 1) + 4, 3), gain: 0.9 },
    { s: 'giantDrum', n: 0, speed: 0.7, gain: 1.1, lasts: 0.55 },
    { s: 'sbd', decay: 0.45, gain: 0.66, lasts: 0.5 },
  ],
}
