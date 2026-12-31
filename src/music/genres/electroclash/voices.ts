import { fading, hall } from '../../voiceTools'
import { organBass, reese, subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const arrowTune = [7, 7, 4, 7, 9, 7, 6, 4]
const queenTune = [4, 3, 4, 0, 6, 4, 7, 4]
const prowling = (step: number) => (step % 8 ? 0 : -1)
const cold = (seconds: number) => ({ s: 'square', cutoff: 2600, hcutoff: 400, attack: 0.002, decay: seconds, sustain: 0.2, release: 0.03, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { ...cold(0.12), note: noteAt(prowling(step), 3), gain: 0.55 },
    { ...organBass(noteAt(prowling(step), 2), 0.1), gain: 1.5 },
    { s: 'clapWide', n: 0, speed: 1.15, gain: 0.8, ...fading(0.12) },
    { s: 'snarePop', n: 0, speed: 1.1, gain: 0.7, ...fading(0.1) },
  ],
  chargerAnswer: (step, noteAt) => [
    { ...cold(0.2), note: noteAt(prowling(step), 3), gain: 0.5, ...hall },
    { ...cold(0.2), note: noteAt(prowling(step) + 4, 3), gain: 0.4, ...hall },
    { ...organBass(noteAt(prowling(step), 2), 0.2), gain: 1.2 },
    { s: 'clapWide', n: 0, gain: 0.85, ...fading(0.22) },
    { s: 'snarePop', n: 0, gain: 0.85, ...fading(0.2) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'piano', note: noteAt(pickByEighth(arrowTune, step), 4), gain: 1.9, ...fading(0.16) },
    { s: 'fingerCymbal', n: 0, gain: 0.45, ...fading(0.08) },
    { s: 'rimClick', n: 0, speed: 1.4, gain: 1.05, ...fading(0.05) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'piano', note: noteAt(pickByEighth(arrowTune, step), 4), gain: 1.7, ...fading(0.3), ...hall },
    { s: 'piano', note: noteAt(pickByEighth(arrowTune, step), 4), gain: 0.7, wait: 0.11, ...fading(0.24), ...hall },
    { ...cold(0.16), note: noteAt(pickByEighth(arrowTune, step), 4), gain: 0.28 },
    { s: 'clapWide', n: 1, speed: 1.5, gain: 0.75, ...fading(0.12) },
    { s: 'fingerCymbal', n: 0, gain: 0.55, ...fading(0.2) },
  ],
  crusherCall: (_, noteAt) => [
    { ...reese(noteAt(0, 2), 420, 0.28), gain: 0.55 },
    { s: 'cellosShort', note: noteAt(0, 2), gain: 1.3, ...fading(0.3) },
    { s: 'kickDeep', n: 0, speed: 0.85, gain: 0.85, ...fading(0.3) },
    { s: 'warDrumMuted', n: 0, gain: 1.1, ...fading(0.3) },
  ],
  crusherAnswer: (_, noteAt) => [
    { ...reese(noteAt(0, 2), 700, 0.4), gain: 0.5 },
    { s: 'cellosShort', note: noteAt(0, 2), gain: 1.15, ...fading(0.4), ...hall },
    { s: 'kickDeep', n: 0, speed: 0.75, gain: 0.8, ...fading(0.4) },
    { s: 'giantDrum', n: 0, speed: 0.9, gain: 1, ...fading(0.6) },
    { s: 'clapWide', n: 0, speed: 0.6, gain: 0.4, ...fading(0.3) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1.02 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(queenTune, step), 4), gain: 1.7, attack: 0.004, release: 0.05, lasts: 0.22 },
    { s: 'harpsichord', note: noteAt(pickByEighth(queenTune, step), 4), gain: 1.2, ...fading(0.24) },
    { ...cold(0.18), note: noteAt(pickByEighth(queenTune, step), 3), gain: 0.4 },
    { ...reese(noteAt(pickByEighth(queenTune, step), 2), 600, 0.22), gain: 0.5 },
    { s: 'kickDeep', n: 0, gain: 0.95, ...fading(0.3) },
    { s: 'clapWide', n: 0, gain: 0.55, ...fading(0.2) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(queenTune, step), 4), gain: 1.5, attack: 0.004, release: 0.08, lasts: 0.3, ...hall },
    { s: 'choir', note: noteAt(pickByEighth(queenTune, step), 4), gain: 0.7, wait: 0.12, attack: 0.004, release: 0.08, lasts: 0.22, ...hall },
    { s: 'harpsichord', note: noteAt(pickByEighth(queenTune, step), 4), gain: 1.15, ...fading(0.34), ...hall },
    { ...cold(0.24), note: noteAt(pickByEighth(queenTune, step), 3), gain: 0.38 },
    { ...reese(noteAt(pickByEighth(queenTune, step), 2), 900, 0.28), gain: 0.42 },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.15, ...fading(0.6) },
    { s: 'clapWide', n: 0, gain: 0.75, ...fading(0.24) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
