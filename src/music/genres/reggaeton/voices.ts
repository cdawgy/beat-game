import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const throwerTune = [0, 1, 4, 1, 5, 4, 1, 0]
const bullTune = [0, 0, -2, 0, 1, 0, -2, -3]
const sub = (note: number, seconds: number) => ({ s: 'sine', note, attack: 0.003, release: 0.06, lasts: seconds })
const picked = (seconds: number) => ({ attack: 0.002, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: () => [
    { s: 'brakeDrum', n: 1, speed: 1.6, gain: 0.45, ...fading(0.08) },
    { s: 'snarePop', n: 0, speed: 1.2, gain: 0.5, ...fading(0.07) },
  ],
  chargerAnswer: () => [
    { s: 'brakeDrum', n: 0, speed: 1.1, gain: 0.8, ...fading(0.3), ...hall },
    { s: 'snarePop', n: 1, gain: 1.35, ...fading(0.24), ...hall },
    { s: 'snarePop', n: 0, speed: 0.85, wait: 0.06, gain: 0.85, ...fading(0.14) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'strumstick', note: noteAt(pickByEighth(throwerTune, step), 4), gain: 0.55, ...picked(0.1) },
    { s: 'sideStick', speed: 1.2, gain: 0.55, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'strumstick', note: noteAt(pickByEighth(throwerTune, step), 4), gain: 1.3, ...picked(0.3), ...hall },
    { s: 'strumstick', note: noteAt(pickByEighth(throwerTune, step), 3), gain: 0.95, wait: 0.02, ...picked(0.32) },
    { s: 'sideStick', gain: 1.5, ...fading(0.12), ...hall },
  ],
  crusherCall: (step, noteAt) => [
    { ...sub(noteAt(pickByEighth(bullTune, step), 2), 0.22), gain: 0.8 },
    { s: 'kickDeep', n: 0, speed: 0.9, gain: 0.7, ...fading(0.25) },
  ],
  crusherAnswer: (step, noteAt) => [
    { ...sub(noteAt(pickByEighth(bullTune, step), 2), 0.5), gain: 1.15 },
    { s: 'kickDeep', n: 1, speed: 0.7, gain: 1.35, ...fading(0.5), ...hall },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 0.95 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'tubularBells', note: noteAt(pickByEighth(throwerTune, step), 3), gain: 0.55, ...picked(0.18) },
    { s: 'anvil', n: 1, gain: 0.25, ...fading(0.12) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'tubularBells', note: noteAt(pickByEighth(throwerTune, step), 3), gain: 1.3, ...picked(0.7), ...hall },
    { s: 'anvil', n: 0, speed: 0.8, gain: 0.5, ...fading(0.35), ...hall },
    { s: 'anvil', n: 2, speed: 1.1, wait: 0.08, gain: 0.3, ...fading(0.2) },
    { s: 'kickHard', n: 0, gain: 1.35, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
