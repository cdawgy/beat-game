import { fading, hall } from '../../voiceTools'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const dealTune = [4, 7, 6, 4, 2, 4, 0, 2]
const reelTune = [0, 2, 3, 4, 3, 1, 0, -1]
const sharpTune = [4, 4, 7, 4, 6, 3, 8, 7]
const short = (seconds: number) => ({ attack: 0.008, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'ride', n: 1, speed: 1.2, gain: 0.4, ...fading(0.1) },
    { s: 'cellosPluck', note: noteAt(pickByEighth(reelTune, step), 2), gain: 0.8, ...fading(0.18) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'ride', n: 2, gain: 0.8, ...fading(0.35), ...hall },
    { s: 'cellosPluck', note: noteAt(pickByEighth(reelTune, step), 2), gain: 1.7, ...fading(0.35), ...hall },
    { s: 'cellosPluck', note: noteAt(pickByEighth(reelTune, step) + 4, 2), gain: 1.1, wait: 0.05, ...fading(0.3) },
    { s: 'ride', n: 0, speed: 0.8, wait: 0.09, gain: 0.45, ...fading(0.2) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'violinsPluck', note: noteAt(pickByEighth(dealTune, step), 4), gain: 0.9, ...fading(0.14) },
    { s: 'triangle', n: 1, speed: 1.3, gain: 0.3, ...fading(0.08) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'violinsPluck', note: noteAt(pickByEighth(dealTune, step), 4), gain: 1.7, ...fading(0.3), ...hall },
    { s: 'violinsPluck', note: noteAt(pickByEighth(dealTune, step) - 2, 4), gain: 1.1, wait: 0.03, ...fading(0.28), ...hall },
    { s: 'triangle', n: 0, gain: 0.75, ...fading(0.25) },
  ],
  crusherCall: () => [
    { s: 'cowbell', n: 0, speed: 0.75, gain: 0.45, ...fading(0.14) },
    { s: 'kickHard', n: 0, speed: 0.85, gain: 0.7, ...fading(0.2) },
  ],
  crusherAnswer: (step, noteAt) => [
    { s: 'cowbell', n: 0, speed: 0.6, gain: 0.95, ...fading(0.4), ...hall },
    { s: 'cowbell', n: 1, speed: 0.75, wait: 0.07, gain: 0.55, ...fading(0.2) },
    { s: 'kickHard', n: 1, speed: 0.7, gain: 1.4, ...fading(0.5) },
    { s: 'sine', note: noteAt(pickByEighth(reelTune, step), 2), gain: 0.9, ...short(0.4) },
  ],
  bossCall: (step, noteAt) => [
    { s: 'mutedTrumpet', note: noteAt(pickByEighth(sharpTune, step), 4), gain: 0.75, ...short(0.14) },
    { s: 'kickHard', n: 0, gain: 0.55, ...fading(0.14) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'mutedTrumpet', note: noteAt(pickByEighth(sharpTune, step), 4), gain: 1.7, ...short(0.4), ...hall },
    { s: 'mutedTrumpet', note: noteAt(pickByEighth(sharpTune, step) - 3, 4), gain: 1.1, ...short(0.35), ...hall },
    { s: 'whipCrack', n: 1, gain: 0.9, ...fading(0.3), ...hall },
    { s: 'whipCrack', n: 0, speed: 0.8, wait: 0.06, gain: 0.5, ...fading(0.16) },
    { s: 'kickHard', n: 1, speed: 0.8, gain: 1.35, ...fading(0.45) },
    { s: 'sine', note: noteAt(pickByEighth(sharpTune, step), 2), gain: 0.8, ...short(0.35) },
  ],
}
