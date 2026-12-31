import { fading, hall } from '../../voiceTools'
import { organBass, subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'
import { fallingStarVoice } from '../fallingStarVoice'

const knifeTune = [4, 7, 9, 7, 11, 9, 7, 4]
const puppetTune = [0, 2, 4, 2, 6, 4, 2, 0]
const rocking = (step: number) => (step % 8 ? 0 : -3)
const held = (seconds: number) => ({ attack: 0.004, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  ...fallingStarVoice,
  chargerCall: (step, noteAt) => [
    { s: 'strumstick', note: noteAt(rocking(step), 3), gain: 1.35, ...fading(0.2) },
    { ...organBass(noteAt(rocking(step), 2), 0.12), gain: 1.3 },
    { s: 'woodblock', n: 0, speed: 0.75, gain: 1, ...fading(0.12) },
    { s: 'fieldSnare', n: 0, speed: 1.1, gain: 0.7, ...fading(0.12) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'strumstick', note: noteAt(rocking(step), 3), gain: 1.3, ...fading(0.28), ...hall },
    { s: 'strumstick', note: noteAt(rocking(step) + 2, 3), gain: 1.05, ...fading(0.28), ...hall },
    { ...organBass(noteAt(rocking(step), 2), 0.22), gain: 1.2 },
    { s: 'tomHigh', n: 0, speed: 0.9, gain: 1, ...fading(0.24) },
    { s: 'fieldSnare', n: 1, gain: 0.85, ...fading(0.22) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'glockenspiel', note: noteAt(pickByEighth(knifeTune, step), 4), gain: 1.2, ...fading(0.18) },
    { s: 'recorder', note: noteAt(pickByEighth(knifeTune, step), 4), gain: 1.1, ...held(0.12) },
    { s: 'woodblock', n: 1, speed: 1.4, gain: 0.8, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'glockenspiel', note: noteAt(pickByEighth(knifeTune, step), 4), gain: 1.2, ...fading(0.3), ...hall },
    { s: 'recorder', note: noteAt(pickByEighth(knifeTune, step), 4), gain: 1.3, ...held(0.2), ...hall },
    { s: 'fingerCymbal', speed: 1.1, gain: 0.6, ...fading(0.18) },
    { s: 'whipCrack', n: 0, speed: 1.3, gain: 0.75, ...fading(0.16) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.3, ...held(0.3) },
    { s: 'kickHouse', n: 0, speed: 0.8, gain: 0.85, ...fading(0.3) },
    { s: 'warDrum', n: 1, speed: 0.9, gain: 0.95, ...fading(0.35) },
    { s: 'cowbell', n: 0, speed: 0.55, gain: 0.55, ...fading(0.2) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.15, ...held(0.45), ...hall },
    { s: 'timpani', note: noteAt(0, 2), gain: 1.1, ...fading(0.45) },
    { s: 'giantDrum', n: 0, speed: 0.8, gain: 0.9, ...fading(0.5) },
    { s: 'crash', n: 0, speed: 0.9, gain: 0.4, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 0.95 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'organ', note: noteAt(pickByEighth(puppetTune, step), 3), gain: 1.7, ...held(0.24) },
    { s: 'harpsichord', note: noteAt(pickByEighth(puppetTune, step), 4), gain: 1.3, ...fading(0.24) },
    { s: 'handChimes', note: noteAt(pickByEighth(puppetTune, step), 4), gain: 1, ...fading(0.26) },
    { s: 'warDrum', n: 1, gain: 1.15, ...fading(0.4) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'organ', note: noteAt(pickByEighth(puppetTune, step), 3), gain: 1.65, ...held(0.3), ...hall },
    { s: 'organ', note: noteAt(pickByEighth(puppetTune, step) + 2, 3), gain: 1.2, ...held(0.28), ...hall },
    { s: 'harpsichord', note: noteAt(pickByEighth(puppetTune, step), 4), gain: 1.3, ...fading(0.3) },
    { s: 'handChimes', note: noteAt(pickByEighth(puppetTune, step), 4), gain: 1, ...fading(0.35) },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    { s: 'crash', n: 1, gain: 0.45, ...fading(0.45) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1 },
  ],
}
