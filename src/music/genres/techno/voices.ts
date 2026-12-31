import { pick } from '../../voiceTools'
import type { EnemyVoices } from '../enemyVoice'

const ringerTune = [7, 4, 8, 7, 4, 3, 5, 4]
const tollTune = [0, 0, 1, 0, 0, 0, 3, 1]

export const voices: EnemyVoices = {
  shooterCall: (step, noteAt) => [{ s: 'handChimes', note: noteAt(pick(ringerTune, step), 4), gain: 1.1 }],
  shooterAnswer: (step, noteAt) => [
    { s: 'handChimes', note: noteAt(pick(ringerTune, step), 4), gain: 1.3, room: 0.3 },
    { s: 'handChimes', note: noteAt(pick(ringerTune, step) + 4, 4), wait: 0.05, gain: 0.8 },
    { s: 'triangle', n: 0, speed: 1.2, release: 0.1, lasts: 0.1, gain: 0.3 },
  ],
  chargerCall: (step) => [
    { s: 'snareSteel', n: 0, speed: step % 8 ? 1.15 : 1, gain: 0.9, lasts: 0.14 },
    { s: 'brakeDrum', n: 1, speed: 1.3, gain: 0.4, lasts: 0.12 },
  ],
  chargerAnswer: () => [
    { s: 'snareSteel', n: 1, speed: 1, gain: 1.15, lasts: 0.2 },
    { s: 'snareSteel', n: 0, speed: 1.2, wait: 0.05, gain: 0.85, lasts: 0.12 },
    { s: 'brakeDrum', n: 0, speed: 1, gain: 0.7, lasts: 0.2, room: 0.2 },
    { s: 'tomLow', n: 0, speed: 1.1, gain: 0.8, lasts: 0.2 },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'gong', speed: 1.5, attack: 0.004, release: 0.2, lasts: 0.4, gain: 0.7 },
    { s: 'timpani', note: noteAt(4, 1), gain: 0.9 },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'gong', speed: 1, release: 0.5, lasts: 1.1, gain: 1.05, room: 0.3 },
    { s: 'giantDrum', n: 0, speed: 0.7, gain: 1, lasts: 0.5 },
    { s: 'timpani', note: noteAt(0, 1), gain: 0.95 },
    { s: 'sbd', decay: 0.5, gain: 0.7, lasts: 0.55 },
  ],
  drifterCall: () => [
    { s: 'tambourine', n: 1, speed: 1.4, gain: 0.6, lasts: 0.12 },
    { s: 'cabasa', n: 1, speed: 1.5, gain: 0.6, lasts: 0.1 },
  ],
  drifterAnswer: () => [
    { s: 'tambourine', n: 0, speed: 1.1, gain: 0.85, lasts: 0.22 },
    { s: 'cabasa', n: 0, speed: 1.2, gain: 0.7, lasts: 0.2 },
    { s: 'vibraslap', speed: 1.6, release: 0.1, lasts: 0.25, gain: 0.45 },
    { s: 'anvil', n: 2, speed: 2.2, hcutoff: 1800, gain: 0.3, lasts: 0.1 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'tubularBells', note: noteAt(pick(tollTune, step >> 1), 3), gain: 1.3, lasts: 0.6 },
    { s: 'tubularBells', note: noteAt(pick(tollTune, step >> 1), 2), gain: 1.2, lasts: 0.7, room: 0.4 },
    { s: 'handChimes', note: noteAt(pick(tollTune, step >> 1) + 4, 4), gain: 0.6 },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'tubularBells', note: noteAt(pick(tollTune, step >> 1), 2), gain: 1.6, lasts: 1.2, room: 0.5 },
    { s: 'tubularBells', note: noteAt(pick(tollTune, step >> 1), 3), gain: 1.3, lasts: 0.9 },
    { s: 'tubularBells', note: noteAt(pick(tollTune, step >> 1) + 4, 3), gain: 0.9, lasts: 0.8 },
    { s: 'gong', speed: 0.8, release: 0.5, lasts: 1, gain: 0.8 },
    { s: 'choir', note: noteAt(pick(tollTune, step >> 1), 2), attack: 0.006, release: 0.2, lasts: 0.4, gain: 1.2 },
    { s: 'giantDrum', n: 0, speed: 0.6, gain: 1.2, lasts: 0.6 },
    { s: 'sbd', decay: 0.6, gain: 0.75, lasts: 0.65 },
  ],
}
