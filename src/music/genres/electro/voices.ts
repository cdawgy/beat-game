import { fading, hall } from '../../voiceTools'
import { subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const valveTune = [7, 8, 4, 7, 11, 8, 7, 4]
const smithTune = [0, 0, 1, 0, 3, 1, 0, -2]
const held = (seconds: number) => ({ attack: 0.01, release: 0.08, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: () => [
    { s: 'brakeDrum', n: 0, speed: 1.3, gain: 0.26, ...fading(0.1) },
    { s: 'snareSteel', n: 1, speed: 1.3, gain: 0.5, ...fading(0.09) },
  ],
  chargerAnswer: () => [
    { s: 'brakeDrum', n: 0, speed: 0.9, gain: 0.75, ...fading(0.35), ...hall },
    { s: 'snareSteel', n: 0, gain: 1.35, ...fading(0.3), ...hall },
    { s: 'brakeDrum', n: 1, speed: 1.5, wait: 0.07, gain: 0.35, ...fading(0.12) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'handChimes', note: noteAt(pickByEighth(valveTune, step), 4), gain: 0.55, ...fading(0.12) },
    { s: 'rimClick', n: 0, speed: 1.3, gain: 0.45, ...fading(0.05) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'handChimes', note: noteAt(pickByEighth(valveTune, step), 4), gain: 1.35, ...fading(0.4), ...hall },
    { s: 'handChimes', note: noteAt(pickByEighth(valveTune, step) - 3, 4), gain: 0.8, wait: 0.03, ...fading(0.3) },
    { s: 'rimClick', n: 1, gain: 1.3, ...fading(0.1), ...hall },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'anvil', n: 1, speed: 0.7, gain: 0.22, ...fading(0.14) },
    { ...warpedBass(noteAt(0, 1), -4, 0.22), gain: 0.7 },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'anvil', n: 0, speed: 0.5, gain: 0.6, ...fading(0.5), ...hall },
    { ...warpedBass(noteAt(0, 1), -12, 0.45), gain: 1.4 },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 0.95 },
  ],
  drifterCall: () => [{ s: 'cabasa', n: 1, speed: 1.3, gain: 0.35, ...fading(0.1) }],
  drifterAnswer: () => [
    { s: 'cabasa', n: 0, gain: 1.3, ...fading(0.3), ...hall },
    { s: 'cabasa', n: 1, speed: 0.75, wait: 0.07, gain: 0.8, ...fading(0.25) },
  ],
  bossCall: (step, noteAt) => [
    { s: 'organPedal', note: noteAt(pickByEighth(smithTune, step), 2), gain: 0.55, ...held(0.2) },
    { s: 'anvil', n: 1, speed: 1.1, gain: 0.18, ...fading(0.1) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'organPedal', note: noteAt(pickByEighth(smithTune, step), 2), gain: 1.3, ...held(0.45), ...hall },
    { s: 'organPedal', note: noteAt(pickByEighth(smithTune, step) - 3, 2), gain: 0.9, ...held(0.4) },
    { s: 'anvil', n: 0, speed: 0.8, gain: 0.55, ...fading(0.45), ...hall },
    { s: 'brakeDrum', n: 0, speed: 0.6, gain: 0.7, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
