import { fading, hall } from '../../voiceTools'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const paradeTune = [4, 4, 5, 4, 2, 0, 2, 4]
const lowTune = [0, 0, -3, 0, 2, 0, -1, -3]
const bossTune = [0, 4, 3, 4, 0, -1, 0, 2]
const short = (seconds: number) => ({ attack: 0.008, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: () => [
    { s: 'fieldSnare', n: 0, speed: 1.2, gain: 0.55, ...fading(0.08) },
    { s: 'tomHigh', n: 0, gain: 0.6, ...fading(0.12) },
  ],
  chargerAnswer: () => [
    { s: 'fieldSnare', n: 1, gain: 1.15, ...fading(0.2), ...hall },
    { s: 'fieldSnare', n: 0, speed: 1.15, wait: 0.05, gain: 0.75, ...fading(0.12) },
    { s: 'tomHigh', n: 1, gain: 1.2, ...fading(0.28), ...hall },
    { s: 'tomHigh', n: 0, speed: 0.85, wait: 0.1, gain: 0.8, ...fading(0.2) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'mutedTrumpet', note: noteAt(pickByEighth(paradeTune, step), 4), gain: 0.75, ...short(0.12) },
    { s: 'woodblock', n: 1, speed: 1.3, gain: 0.6, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'mutedTrumpet', note: noteAt(pickByEighth(paradeTune, step), 4), gain: 1.5, ...short(0.26), ...hall },
    { s: 'mutedTrumpet', note: noteAt(pickByEighth(paradeTune, step) - 2, 4), gain: 0.9, ...short(0.22), ...hall },
    { s: 'woodblock', n: 0, gain: 1.15, ...fading(0.12) },
  ],
  crusherCall: (step, noteAt) => [
    { s: 'tubasShort', note: noteAt(pickByEighth(lowTune, step), 2), gain: 0.9, ...short(0.22) },
    { s: 'giantDrum', n: 0, speed: 1.15, gain: 0.55, ...fading(0.22) },
  ],
  crusherAnswer: (step, noteAt) => [
    { s: 'tubasShort', note: noteAt(pickByEighth(lowTune, step), 2), gain: 1.7, ...short(0.45), ...hall },
    { s: 'tubasShort', note: noteAt(pickByEighth(lowTune, step) + 4, 2), gain: 0.9, ...short(0.35) },
    { s: 'giantDrum', n: 1, speed: 0.85, gain: 1.4, ...fading(0.55), ...hall },
    { s: 'sine', note: noteAt(pickByEighth(lowTune, step), 2), gain: 0.8, ...short(0.4) },
  ],
  bossCall: (step, noteAt) => [
    { s: 'trombonesShort', note: noteAt(pickByEighth(bossTune, step), 3), gain: 0.75, ...short(0.18) },
    { s: 'fieldSnare', n: 0, speed: 1.1, gain: 0.6, ...fading(0.1) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'trombonesShort', note: noteAt(pickByEighth(bossTune, step), 3), gain: 1.7, ...short(0.45), ...hall },
    { s: 'trombonesShort', note: noteAt(pickByEighth(bossTune, step) + 4, 3), gain: 1.1, ...short(0.4), ...hall },
    { s: 'fieldSnare', n: 1, gain: 1.25, ...fading(0.26), ...hall },
    { s: 'fieldSnare', n: 0, speed: 0.9, wait: 0.05, gain: 0.75, ...fading(0.16) },
    { s: 'cymbalSwell', speed: 1.6, gain: 0.55, ...fading(0.6) },
    { s: 'sine', note: noteAt(pickByEighth(bossTune, step), 2), gain: 0.8, ...short(0.35) },
  ],
}
