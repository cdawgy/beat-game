import { fading, hall } from '../../voiceTools'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const neonTune = [4, 6, 7, 4, 2, 4, 3, 0]
const alleyTune = [0, 2, 3, 4, 6, 4, 3, 2]
const tankTune = [0, 0, -3, -1, 0, -3, 2, 0]
const catTune = [7, 6, 4, 7, 3, 4, 2, 0]
const short = (seconds: number) => ({ attack: 0.008, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'saxophone', note: noteAt(pickByEighth(alleyTune, step), 3), gain: 0.7, ...short(0.12) },
    { s: 'snare', n: 0, speed: 1.2, gain: 0.55, ...fading(0.09) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'saxophone', note: noteAt(pickByEighth(alleyTune, step), 3), gain: 1.6, ...short(0.3), ...hall },
    { s: 'saxophone', note: noteAt(pickByEighth(alleyTune, step) - 2, 3), gain: 1, ...short(0.28), ...hall },
    { s: 'snare', n: 1, gain: 1.2, ...fading(0.26), ...hall },
    { s: 'snare', n: 2, speed: 0.85, wait: 0.06, gain: 0.7, ...fading(0.16) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'vibraphone', note: noteAt(pickByEighth(neonTune, step), 4), gain: 0.85, ...fading(0.18) },
    { s: 'fingerCymbal', speed: 1.4, gain: 0.2, ...fading(0.08) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'vibraphone', note: noteAt(pickByEighth(neonTune, step), 4), gain: 1.7, ...fading(0.45), ...hall },
    { s: 'vibraphone', note: noteAt(pickByEighth(neonTune, step) - 2, 4), gain: 1.1, wait: 0.03, ...fading(0.4), ...hall },
    { s: 'fingerCymbal', gain: 0.55, ...fading(0.3) },
  ],
  crusherCall: (step, noteAt) => [
    { s: 'trombonesShort', note: noteAt(pickByEighth(tankTune, step), 2), gain: 0.85, ...short(0.22) },
    { s: 'timpani', note: noteAt(pickByEighth(tankTune, step), 2), gain: 0.55, ...fading(0.22) },
  ],
  crusherAnswer: (step, noteAt) => [
    { s: 'trombonesShort', note: noteAt(pickByEighth(tankTune, step), 2), gain: 1.7, ...short(0.45), ...hall },
    { s: 'trombonesShort', note: noteAt(pickByEighth(tankTune, step) + 4, 2), gain: 1, ...short(0.4) },
    { s: 'timpani', note: noteAt(pickByEighth(tankTune, step), 2), gain: 1.4, ...fading(0.6), ...hall },
    { s: 'sine', note: noteAt(pickByEighth(tankTune, step), 2), gain: 0.8, ...short(0.4) },
  ],
  bossCall: (step, noteAt) => [
    { s: 'saxophone', note: noteAt(pickByEighth(catTune, step), 3), gain: 0.75, ...short(0.14) },
    { s: 'timpani', note: noteAt(0, 2), gain: 0.45, ...fading(0.16) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'saxophone', note: noteAt(pickByEighth(catTune, step), 3), gain: 1.7, ...short(0.45), ...hall },
    { s: 'saxophone', note: noteAt(pickByEighth(catTune, step) - 4, 3), gain: 1.2, ...short(0.4), ...hall },
    { s: 'cymbalScrape', speed: 1.3, gain: 0.55, ...fading(0.6), ...hall },
    { s: 'timpani', note: noteAt(pickByEighth(catTune, step), 2), gain: 1.4, ...fading(0.65) },
    { s: 'timpani', note: noteAt(0, 2), gain: 0.8, wait: 0.08, ...fading(0.3) },
    { s: 'sine', note: noteAt(pickByEighth(catTune, step), 2), gain: 0.8, ...short(0.35) },
  ],
}
