import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const rudeTune = [0, 0, 1, 0, 4, 3, 1, 0]
const lunging = (step: number) => (step % 8 ? 0 : -3)
const knockSpeeds = [1.2, 1.2, 1.5, 1.2, 1.35, 1, 1.5, 1.35]
const sub = (note: number, seconds: number) => ({ s: 'sine', note, attack: 0.003, release: 0.06, lasts: seconds })
const siren = (speed: number, seconds: number) => ({ s: 'siren', speed, attack: 0.02, release: 0.08, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: () => [
    { s: 'brakeDrum', n: 0, speed: 1.4, gain: 0.5, ...fading(0.09) },
    { s: 'tomHigh', n: 0, gain: 0.8, ...fading(0.14) },
  ],
  chargerAnswer: () => [
    { s: 'brakeDrum', n: 1, speed: 1.2, gain: 0.75, ...fading(0.25), ...hall },
    { s: 'tomHigh', n: 1, gain: 1.2, ...fading(0.26), ...hall },
    { s: 'tomHigh', n: 0, speed: 0.8, wait: 0.06, gain: 0.9, ...fading(0.2) },
  ],
  shooterCall: (step) => [
    { s: 'woodblock', n: 0, speed: pickByEighth(knockSpeeds, step), gain: 1.1, ...fading(0.08) },
    { s: 'triangle', n: 1, speed: 1.2, gain: 0.45, ...fading(0.08) },
  ],
  shooterAnswer: (step) => [
    { s: 'woodblock', n: 0, speed: pickByEighth(knockSpeeds, step), gain: 1.6, ...fading(0.14), ...hall },
    { s: 'woodblock', n: 1, speed: pickByEighth(knockSpeeds, step), wait: 0.04, gain: 0.9, ...fading(0.1) },
    { s: 'triangle', n: 0, speed: 1.2, gain: 0.9, ...fading(0.35), ...hall },
  ],
  drifterCall: () => [{ s: 'vibraslap', n: 0, speed: 1.3, gain: 0.55, ...fading(0.25) }],
  drifterAnswer: () => [{ s: 'vibraslap', n: 0, speed: 1.1, gain: 0.95, ...fading(0.6), ...hall }],
  crusherCall: (step, noteAt) => [
    { ...sub(noteAt(lunging(step), 2), 0.24), gain: 0.8 },
    { s: 'kickDeep', n: 0, speed: 0.85, gain: 0.85, ...fading(0.3) },
  ],
  crusherAnswer: (step, noteAt) => [
    { ...sub(noteAt(lunging(step), 2), 0.42), gain: 1.05 },
    { s: 'kickDeep', n: 1, speed: 0.75, gain: 1.25, ...fading(0.45), ...hall },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 0.95 },
  ],
  bossCall: (step, noteAt) => [
    { ...sub(noteAt(pickByEighth(rudeTune, step), 3), 0.22), gain: 0.55 },
    { ...siren(1.2, 0.2), gain: 0.25 },
    { s: 'brakeDrum', n: 0, gain: 0.45, ...fading(0.18) },
  ],
  bossAnswer: (step, noteAt) => [
    { ...sub(noteAt(pickByEighth(rudeTune, step), 3), 0.4), gain: 0.85 },
    { ...sub(noteAt(pickByEighth(rudeTune, step), 2), 0.4), gain: 0.7 },
    { ...siren(1, 0.45), gain: 0.5, ...hall },
    { s: 'brakeDrum', n: 1, speed: 0.8, gain: 0.9, ...fading(0.45), ...hall },
    { s: 'kickDeep', n: 1, gain: 1, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
