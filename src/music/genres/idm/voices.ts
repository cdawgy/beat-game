import { fading, hall } from '../../voiceTools'
import { neuroBass, organBass, subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const prismTune = [7, 9, 11, 14, 11, 9, 8, 4]
const shardTune = [0, 4, 7, 1, 8, 7, 4, 3]
const ramming = (step: number) => (step % 8 ? 0 : -3)
const rung = (seconds: number) => ({ attack: 0.003, release: 0.08, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'vibraphone', note: noteAt(ramming(step), 3), gain: 2.1, ...fading(0.18) },
    { ...organBass(noteAt(ramming(step), 2), 0.1), gain: 1.4 },
    { s: 'snareSteel', n: 0, speed: 1.2, gain: 0.85, ...fading(0.1) },
    { s: 'rimClick', n: 0, gain: 0.9, ...fading(0.06) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'vibraphone', note: noteAt(ramming(step), 3), gain: 1.9, ...fading(0.28), ...hall },
    { s: 'vibraphone', note: noteAt(ramming(step) + 4, 3), gain: 1.4, ...fading(0.28), ...hall },
    { ...organBass(noteAt(ramming(step), 2), 0.2), gain: 1.2 },
    { s: 'snareSteel', n: 0, gain: 0.95, ...fading(0.22) },
    { s: 'snareBreak', n: 0, speed: 1.3, gain: 0.6, wait: 0.05, ...fading(0.1) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'glockenspiel', note: noteAt(pickByEighth(prismTune, step), 4), gain: 1.3, ...rung(0.14) },
    { s: 'triangle', n: 0, speed: 1.4, gain: 0.6, ...fading(0.06) },
    { s: 'rimClick', n: 0, speed: 1.6, gain: 1, ...fading(0.04) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'glockenspiel', note: noteAt(pickByEighth(prismTune, step), 4), gain: 1.3, ...rung(0.3), ...hall },
    { s: 'glockenspiel', note: noteAt(pickByEighth(prismTune, step), 4), gain: 0.6, wait: 0.09, ...rung(0.2), ...hall },
    { s: 'vibraphone', note: noteAt(pickByEighth(prismTune, step), 4), gain: 1.4, ...fading(0.3), ...hall },
    { s: 'rimClick', n: 0, speed: 1.3, gain: 1.25, ...fading(0.08) },
    { s: 'hatOpen', n: 0, speed: 1.4, gain: 0.55, ...fading(0.12) },
  ],
  crusherCall: (_, noteAt) => [
    { ...neuroBass(noteAt(0, 2), 420, 0.28), gain: 0.45 },
    { s: 'marimba', note: noteAt(0, 2), gain: 1.5, ...fading(0.3) },
    { s: 'kickDeep', n: 0, speed: 0.9, gain: 0.85, ...fading(0.3) },
    { s: 'anvil', n: 0, speed: 0.6, gain: 0.5, ...fading(0.25) },
  ],
  crusherAnswer: (_, noteAt) => [
    { ...neuroBass(noteAt(0, 2), 700, 0.4), gain: 0.4 },
    { s: 'marimba', note: noteAt(0, 2), gain: 1.3, ...fading(0.4), ...hall },
    { s: 'kickDeep', n: 0, speed: 0.8, gain: 0.8, ...fading(0.4) },
    { s: 'giantDrum', n: 0, speed: 0.9, gain: 0.95, ...fading(0.6) },
    { s: 'anvil', n: 1, speed: 0.6, gain: 0.45, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1.02 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'vibraphone', note: noteAt(pickByEighth(shardTune, step), 3), gain: 2, ...fading(0.26) },
    { s: 'glockenspiel', note: noteAt(pickByEighth(shardTune, step), 4), gain: 0.95, ...rung(0.2) },
    { s: 'tubularBells', note: noteAt(pickByEighth(shardTune, step), 3), gain: 0.9, ...rung(0.3) },
    { ...neuroBass(noteAt(pickByEighth(shardTune, step), 2), 600, 0.22), gain: 0.42 },
    { s: 'kickBreak', n: 0, gain: 0.95, ...fading(0.3) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'vibraphone', note: noteAt(pickByEighth(shardTune, step), 3), gain: 1.8, ...fading(0.34), ...hall },
    { s: 'glockenspiel', note: noteAt(pickByEighth(shardTune, step), 4), gain: 0.95, ...rung(0.26), ...hall },
    { s: 'tubularBells', note: noteAt(pickByEighth(shardTune, step), 3), gain: 0.95, ...rung(0.4), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(shardTune, step), 4), gain: 1.2, ...rung(0.3) },
    { ...neuroBass(noteAt(pickByEighth(shardTune, step), 2), 950, 0.28), gain: 0.38 },
    { s: 'giantDrum', n: 0, gain: 1, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
