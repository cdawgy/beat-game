import { pick, rippling } from '../../voiceTools'
import type { EnemyVoices } from '../enemyVoice'

const gazerTune = [4, 7, 5, 8, 7, 4, 2, 1]
const mothTune = [4, 5, 4, 1, 0, 1, 4, 7]
const harpFall = [11, 9, 7, 4, 2]
const secondsBetweenStrings = 0.028
const echoSeconds = 0.16

export const voices: EnemyVoices = {
  shooterCall: (step, noteAt) => [
    { s: 'vibraphone', note: noteAt(pick(gazerTune, step), 4), gain: 1.1 },
    { s: 'danTranh', note: noteAt(pick(gazerTune, step), 3), gain: 0.8 },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'vibraphone', note: noteAt(pick(gazerTune, step), 4), gain: 1.3, room: 0.3 },
    { s: 'danTranh', note: noteAt(pick(gazerTune, step), 4), gain: 1.1 },
    { s: 'danTranh', note: noteAt(pick(gazerTune, step) + 4, 4), wait: 0.05, gain: 0.7 },
  ],
  chargerCall: (step, noteAt) => rippling(harpFall.slice(0, 3).map((degree) => noteAt(degree + (step % 8 ? 0 : 1), 4)), secondsBetweenStrings, { s: 'harp', gain: 1.1, lasts: 0.2 }),
  chargerAnswer: (step, noteAt) => [
    ...rippling(harpFall.map((degree) => noteAt(degree + (step % 8 ? 0 : 1), 4)), secondsBetweenStrings, { s: 'harp', gain: 1.25, lasts: 0.3, room: 0.2 }),
    { s: 'frameDrumSmall', n: 0, speed: 1.2, gain: 0.8, lasts: 0.15 },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'frameDrum', n: 1, speed: 0.6, cutoff: 900, gain: 1, lasts: 0.35 },
    { s: 'timpani', note: noteAt(4, 1), cutoff: 1200, gain: 0.8 },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'giantDrum', n: 2, speed: 0.6, cutoff: 700, gain: 1.2, lasts: 0.7, room: 0.3 },
    { s: 'frameDrum', n: 0, speed: 0.5, cutoff: 800, gain: 1.1, lasts: 0.5 },
    { s: 'timpani', note: noteAt(0, 1), cutoff: 1000, gain: 0.9 },
    { s: 'sine', note: noteAt(0, 1), penv: 7, pdecay: 0.08, attack: 0.004, decay: 0.5, sustain: 0, gain: 0.8, lasts: 0.55 },
  ],
  drifterCall: () => [{ s: 'windChimes', speed: 1.3, attack: 0.01, release: 0.15, lasts: 0.25, gain: 0.6 }],
  drifterAnswer: (step, noteAt) => [
    { s: 'windChimes', speed: 1, release: 0.3, lasts: 0.5, gain: 0.8, room: 0.3 },
    { s: 'glockenspiel', note: noteAt(pick(gazerTune, step), 5), gain: 0.4 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pick(mothTune, step >> 1), 3), attack: 0.01, release: 0.2, lasts: 0.32, gain: 1.4, room: 0.5 },
    { s: 'choir', note: noteAt(pick(mothTune, step >> 1), 3), wait: echoSeconds, attack: 0.01, release: 0.2, lasts: 0.26, gain: 0.7, room: 0.5 },
    { s: 'vibraphone', note: noteAt(pick(mothTune, step >> 1), 4), gain: 1.2 },
    { s: 'vibraphone', note: noteAt(pick(mothTune, step >> 1), 4), wait: echoSeconds, gain: 0.6 },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pick(mothTune, step >> 1), 3), attack: 0.006, release: 0.25, lasts: 0.4, gain: 1.6, room: 0.5 },
    { s: 'choir', note: noteAt(pick(mothTune, step >> 1) + 4, 3), attack: 0.006, release: 0.25, lasts: 0.4, gain: 1.1 },
    { s: 'choir', note: noteAt(pick(mothTune, step >> 1), 3), wait: echoSeconds, attack: 0.01, release: 0.25, lasts: 0.3, gain: 0.8, room: 0.5 },
    { s: 'vibraphone', note: noteAt(pick(mothTune, step >> 1), 4), gain: 1.4 },
    { s: 'vibraphone', note: noteAt(pick(mothTune, step >> 1) + 7, 4), wait: echoSeconds / 2, gain: 0.9 },
    { s: 'vibraphone', note: noteAt(pick(mothTune, step >> 1), 4), wait: echoSeconds, gain: 0.7 },
    { s: 'giantDrum', n: 2, speed: 0.6, cutoff: 800, gain: 1.1, lasts: 0.6 },
    { s: 'sbd', decay: 0.5, gain: 0.65, lasts: 0.55 },
  ],
}
