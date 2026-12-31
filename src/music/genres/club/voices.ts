import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const corkTune = [7, 4, 8, 7, 4, 1, 3, 4]
const bellTune = [0, 4, 1, 0, 5, 4, 1, 0]
const lunging = (step: number) => (step % 8 ? 0 : -3)
const plucked = (seconds: number) => ({ attack: 0.002, release: 0.04, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'snareBreak', n: 0, speed: 1.2, gain: 0.85, ...fading(0.1) },
    { s: 'cellosPluck', note: noteAt(lunging(step), 2), gain: 1.3, ...fading(0.18) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'snareBreak', n: 1, gain: 1.15, ...fading(0.26), ...hall },
    { s: 'snareBreak', n: 2, speed: 0.85, wait: 0.06, gain: 0.7, ...fading(0.18) },
    { s: 'cellosPluck', note: noteAt(lunging(step), 2), gain: 1.55, ...fading(0.3), ...hall },
    { s: 'cellosPluck', note: noteAt(lunging(step) + 4, 2), gain: 1.1, ...fading(0.28) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'triangle', n: 1, speed: 1.2, gain: 0.7, ...fading(0.14) },
    { s: 'woodblock', n: 1, gain: 0.9, ...fading(0.06) },
    { s: 'sine', note: noteAt(pickByEighth(corkTune, step), 4), penv: 12, pdecay: 0.02, gain: 0.45, ...fading(0.1) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'triangle', n: 0, gain: 1.1, ...fading(0.35), ...hall },
    { s: 'woodblock', n: 0, speed: 1.2, gain: 1.3, ...fading(0.1) },
    { s: 'sine', note: noteAt(pickByEighth(corkTune, step), 4), penv: 12, pdecay: 0.02, gain: 0.7, ...fading(0.22), ...hall },
    { s: 'handClap', n: 2, speed: 1.3, gain: 0.6, ...fading(0.12) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'brakeDrum', n: 0, speed: 0.75, gain: 0.55, ...fading(0.2) },
    { s: 'kickBreak', n: 0, speed: 0.85, gain: 1.05, ...fading(0.3) },
    { s: 'sine', note: noteAt(0, 2), gain: 0.6, ...plucked(0.24) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'brakeDrum', n: 1, speed: 0.65, gain: 0.85, ...fading(0.45), ...hall },
    { s: 'kickBreak', n: 1, speed: 0.75, gain: 1.25, ...fading(0.45) },
    { s: 'giantDrum', n: 0, gain: 0.8, ...fading(0.5) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'tubularBells', note: noteAt(pickByEighth(bellTune, step), 4), gain: 0.9, ...fading(0.3) },
    { s: 'brakeDrum', n: 0, gain: 0.5, ...fading(0.18) },
    { s: 'giantDrum', n: 1, speed: 1.2, gain: 0.75, ...fading(0.25) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'tubularBells', note: noteAt(pickByEighth(bellTune, step), 4), gain: 1.2, ...fading(0.65), ...hall },
    { s: 'tubularBells', note: noteAt(pickByEighth(bellTune, step) - 2, 4), gain: 0.85, ...fading(0.55), ...hall },
    { s: 'brakeDrum', n: 1, speed: 0.8, gain: 0.75, ...fading(0.35) },
    { s: 'giantDrum', n: 0, speed: 0.85, gain: 1.25, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1 },
  ],
}
