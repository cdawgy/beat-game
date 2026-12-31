import { fading, hall } from '../../voiceTools'
import { reese, subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const thornTune = [4, 7, 4, 2, 6, 4, 7, 0]
const requiemTune = [7, 5, 8, 7, 4, 5, 8, 4]
const charging = (step: number) => (step % 8 ? 0 : -3)
const sung = (seconds: number) => ({ begin: 0.06, attack: 0.004, release: 0.1, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'piano', note: noteAt(charging(step), 2), gain: 1.29, ...fading(0.2) },
    { s: 'strumstick', note: noteAt(charging(step), 3), gain: 1.21, ...fading(0.14) },
    { s: 'snareBreak', n: 0, speed: 1.15, gain: 0.85, ...fading(0.1) },
    { s: 'conga', n: 1, speed: 0.8, gain: 0.6, ...fading(0.18) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'piano', note: noteAt(charging(step), 2), gain: 1.44, ...fading(0.3), ...hall },
    { s: 'strumstick', note: noteAt(charging(step), 3), gain: 1.17, ...fading(0.24) },
    { s: 'snareBreak', n: 1, gain: 0.98, ...fading(0.24) },
    { s: 'kickBreak', n: 0, gain: 0.61, ...fading(0.24) },
    { s: 'conga', n: 2, speed: 0.7, gain: 0.57, ...fading(0.24) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'marimba', note: noteAt(pickByEighth(thornTune, step), 4), gain: 1.59, ...fading(0.16) },
    { s: 'bongo', n: 1, speed: 1.3, gain: 0.89, ...fading(0.08) },
    { s: 'ride', n: 0, gain: 0.65, ...fading(0.08) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'marimba', note: noteAt(pickByEighth(thornTune, step), 4), gain: 1.28, ...fading(0.26), ...hall },
    { s: 'harpsichord', note: noteAt(pickByEighth(thornTune, step), 4), gain: 0.88, ...fading(0.24), ...hall },
    { s: 'bongo', n: 0, speed: 1.2, gain: 0.74, ...fading(0.12) },
    { s: 'snareBreak', n: 2, speed: 1.6, gain: 0.61, ...fading(0.08) },
    { s: 'ride', n: 2, gain: 0.44, ...fading(0.2) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'marimba', note: noteAt(0, 2), gain: 0.87, ...fading(0.35) },
    { s: 'timpani', note: noteAt(0, 1), gain: 0.9, ...fading(0.4) },
    { s: 'logDrum', n: 1, speed: 0.55, gain: 0.85, ...fading(0.25) },
    { s: 'kickBreak', n: 0, speed: 0.8, gain: 0.62, ...fading(0.3) },
    { ...reese(noteAt(0, 2), 700, 0.3), gain: 0.32 },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'marimba', note: noteAt(0, 2), gain: 0.79, ...fading(0.5), ...hall },
    { s: 'timpani', note: noteAt(0, 1), gain: 0.93, ...fading(0.6), ...hall },
    { s: 'giantDrum', n: 0, speed: 0.7, gain: 0.91, ...fading(0.5) },
    { s: 'kickBreak', n: 0, speed: 0.7, gain: 0.71, ...fading(0.4) },
    { ...reese(noteAt(0, 2), 1100, 0.45), gain: 0.47 },
    { ...subDrop(noteAt(0, 1), 0.5), gain: 1.07 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(requiemTune, step), 3), gain: 2.78, ...sung(0.17) },
    { s: 'choir', note: noteAt(pickByEighth(requiemTune, step) + 2, 3), gain: 2.28, ...sung(0.17) },
    { s: 'harpsichord', note: noteAt(pickByEighth(requiemTune, step), 3), gain: 1.18, ...fading(0.2) },
    { s: 'timpani', note: noteAt(0, 1), gain: 1.07, ...fading(0.45) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(requiemTune, step), 3), gain: 2.78, ...sung(0.2), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(requiemTune, step) + 2, 3), gain: 2.4, ...sung(0.2), ...hall },
    { s: 'harpsichord', note: noteAt(pickByEighth(requiemTune, step), 3), gain: 1.11, ...fading(0.3), ...hall },
    { s: 'snareBreak', n: 0, speed: 0.8, gain: 0.72, ...fading(0.3) },
    { ...reese(noteAt(pickByEighth(requiemTune, step), 1), 1300, 0.24), gain: 0.54 },
    { s: 'sbd', decay: 0.5, gain: 0.7, lasts: 0.55 },
  ],
}
