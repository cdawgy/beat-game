import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const thornTune = [7, 6, 7, 4, 2, 4, 9, 7]
const queenTune = [4, 3, 2, 0, 5, 4, 2, 6]
const lunging = (step: number) => (step % 8 ? 0 : -3)
const voiceHeld = (seconds: number) => ({ attack: 0.012, release: 0.08, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(lunging(step), 2), gain: 1.3, ...fading(0.18) },
    { s: 'snareGarage', n: 0, speed: 1.2, gain: 0.8, ...fading(0.1) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(lunging(step), 2), gain: 1.5, ...fading(0.3), ...hall },
    { s: 'cellosShort', note: noteAt(lunging(step) + 2, 3), gain: 1.1, ...fading(0.28), ...hall },
    { s: 'snareGarage', n: 1, gain: 1.15, ...fading(0.26) },
    { s: 'snareGarage', n: 0, speed: 0.8, wait: 0.06, gain: 0.6, ...fading(0.18) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'harpsichord', note: noteAt(pickByEighth(thornTune, step), 4), gain: 1.3, ...fading(0.16) },
    { s: 'vibraphone', note: noteAt(pickByEighth(thornTune, step), 4), gain: 1.1, ...fading(0.16) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'harpsichord', note: noteAt(pickByEighth(thornTune, step), 4), gain: 1.7, ...fading(0.3), ...hall },
    { s: 'harpsichord', note: noteAt(pickByEighth(thornTune, step), 3), gain: 1, wait: 0.03, ...fading(0.26), ...hall },
    { s: 'vibraphone', note: noteAt(pickByEighth(thornTune, step) + 2, 4), gain: 1.4, ...fading(0.35), ...hall },
    { s: 'rimClick', n: 0, speed: 1.2, gain: 1.1, ...fading(0.08) },
  ],
  crusherCall: (step, noteAt) => [
    { s: 'sine', note: noteAt(lunging(step), 2), gain: 0.8, attack: 0.003, release: 0.05, lasts: 0.26 },
    { s: 'organPedal', note: noteAt(lunging(step), 2), gain: 1.2, attack: 0.004, release: 0.05, lasts: 0.26 },
    { s: 'kickGarage', n: 0, speed: 0.85, gain: 0.8, ...fading(0.3) },
  ],
  crusherAnswer: (step, noteAt) => [
    { s: 'sine', note: noteAt(lunging(step), 2), gain: 1, attack: 0.003, release: 0.08, lasts: 0.45 },
    { s: 'organPedal', note: noteAt(lunging(step), 2), gain: 1.4, attack: 0.004, release: 0.08, lasts: 0.45, ...hall },
    { s: 'kickGarage', n: 1, speed: 0.7, gain: 1.15, ...fading(0.45) },
    { s: 'tomLow', n: 1, speed: 0.7, gain: 0.8, ...fading(0.35) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(queenTune, step), 3), gain: 1.5, ...voiceHeld(0.22) },
    { s: 'harpsichord', note: noteAt(pickByEighth(queenTune, step), 4), gain: 1.1, ...fading(0.2) },
    { s: 'timpani', note: noteAt(0, 2), gain: 0.9, ...fading(0.25) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(queenTune, step), 3), gain: 1.7, ...voiceHeld(0.36), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(queenTune, step) + 4, 3), gain: 1.2, ...voiceHeld(0.36), ...hall },
    { s: 'harpsichord', note: noteAt(pickByEighth(queenTune, step), 4), gain: 1.5, ...fading(0.4), ...hall },
    { s: 'timpani', note: noteAt(0, 2), gain: 1.5, ...fading(0.6) },
    { s: 'kickGarage', n: 1, speed: 0.8, gain: 1, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1 },
  ],
}
