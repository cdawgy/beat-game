import { fading, hall } from '../../voiceTools'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const corkTune = [7, 9, 7, 4, 6, 7, 4, 2]
const hulkTune = [0, 0, -3, 0, -1, 0, 2, -3]
const uprightTune = [0, 4, 6, 4, 3, 2, 0, -1]

export const voices: EnemyVoices = {
  chargerCall: () => [
    { s: 'brakeDrum', n: 0, speed: 1.3, gain: 0.22, ...fading(0.08) },
    { s: 'snareRoll', n: 0, speed: 1.1, gain: 0.4, ...fading(0.14) },
  ],
  chargerAnswer: () => [
    { s: 'brakeDrum', n: 1, gain: 0.55, ...fading(0.3), ...hall },
    { s: 'brakeDrum', n: 0, speed: 0.8, wait: 0.06, gain: 0.3, ...fading(0.18) },
    { s: 'snareRoll', n: 0, gain: 1.05, ...fading(0.35), ...hall },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'piano', note: noteAt(pickByEighth(corkTune, step), 4), gain: 0.85, ...fading(0.14) },
    { s: 'sideStick', speed: 1.2, gain: 0.6, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'piano', note: noteAt(pickByEighth(corkTune, step), 4), gain: 1.6, ...fading(0.3), ...hall },
    { s: 'piano', note: noteAt(pickByEighth(corkTune, step) - 2, 4), gain: 1.1, wait: 0.03, ...fading(0.26), ...hall },
    { s: 'sideStick', gain: 1.25, ...fading(0.1) },
  ],
  crusherCall: (step, noteAt) => [
    { s: 'piano', note: noteAt(pickByEighth(hulkTune, step), 2), gain: 1, ...fading(0.24) },
    { s: 'tomLow', n: 0, speed: 0.9, gain: 0.7, ...fading(0.2) },
  ],
  crusherAnswer: (step, noteAt) => [
    { s: 'piano', note: noteAt(pickByEighth(hulkTune, step), 2), gain: 1.7, ...fading(0.55), ...hall },
    { s: 'piano', note: noteAt(pickByEighth(hulkTune, step) + 4, 2), gain: 1.1, ...fading(0.45) },
    { s: 'tomLow', n: 1, speed: 0.65, gain: 1.4, ...fading(0.5), ...hall },
    { s: 'sine', note: noteAt(pickByEighth(hulkTune, step), 2), gain: 0.8, ...fading(0.4) },
  ],
  bossCall: (step, noteAt) => [
    { s: 'piano', note: noteAt(pickByEighth(uprightTune, step), 3), gain: 0.8, ...fading(0.16) },
    { s: 'piano', note: noteAt(pickByEighth(uprightTune, step), 4), gain: 0.6, ...fading(0.14) },
    { s: 'anvil', n: 1, speed: 1.2, gain: 0.18, ...fading(0.08) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'piano', note: noteAt(pickByEighth(uprightTune, step), 2), gain: 1.5, ...fading(0.5), ...hall },
    { s: 'piano', note: noteAt(pickByEighth(uprightTune, step), 3), gain: 1.6, ...fading(0.45), ...hall },
    { s: 'piano', note: noteAt(pickByEighth(uprightTune, step), 4), gain: 1.2, ...fading(0.4) },
    { s: 'anvil', n: 0, gain: 0.55, ...fading(0.4), ...hall },
    { s: 'tomLow', n: 1, speed: 0.6, gain: 1.4, ...fading(0.55) },
    { s: 'anvil', n: 2, speed: 0.8, wait: 0.07, gain: 0.25, ...fading(0.2) },
  ],
}
