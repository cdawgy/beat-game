import { fading, hall } from '../../voiceTools'
import { organBass, subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const needleTune = [7, 4, 9, 4, 7, 2, 4, 9]
const clockTune = [0, 0, 1, 0, 3, 0, 1, 4]
const stepping = (step: number) => (step % 8 ? 0 : 2)

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'marimba', note: noteAt(stepping(step), 3), gain: 1.9, ...fading(0.18) },
    { ...organBass(noteAt(stepping(step), 2), 0.1), gain: 1.4 },
    { s: 'woodblock', n: 0, speed: 0.8, gain: 1.1, ...fading(0.08) },
    { s: 'snareSoft', n: 0, speed: 1.3, gain: 0.8, ...fading(0.08) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'marimba', note: noteAt(stepping(step), 3), gain: 1.8, ...fading(0.28), ...hall },
    { s: 'marimba', note: noteAt(stepping(step) + 4, 3), gain: 1.4, ...fading(0.26), ...hall },
    { ...organBass(noteAt(stepping(step), 2), 0.2), gain: 1.2 },
    { s: 'woodblock', n: 1, speed: 0.7, gain: 1.1, ...fading(0.12) },
    { s: 'clapWide', n: 1, gain: 0.7, ...fading(0.16) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'glockenspiel', note: noteAt(pickByEighth(needleTune, step), 5), gain: 0.55, ...fading(0.18) },
    { s: 'marimba', note: noteAt(pickByEighth(needleTune, step), 4), gain: 1.3, ...fading(0.14) },
    { s: 'rimClick', n: 0, speed: 1.6, gain: 1.1, ...fading(0.05) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'glockenspiel', note: noteAt(pickByEighth(needleTune, step), 5), gain: 0.55, ...fading(0.35), ...hall },
    { s: 'marimba', note: noteAt(pickByEighth(needleTune, step), 4), gain: 1.5, ...fading(0.25), ...hall },
    { s: 'vibraphone', note: noteAt(pickByEighth(needleTune, step), 4), gain: 1.3, ...fading(0.35) },
    { s: 'rimClick', n: 1, speed: 1.4, gain: 1.2, ...fading(0.08) },
    { s: 'woodblock', n: 0, speed: 1.5, gain: 0.8, ...fading(0.08) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'marimba', note: noteAt(0, 2), gain: 2, ...fading(0.35) },
    { ...organBass(noteAt(0, 1), 0.28), gain: 1.1 },
    { s: 'kickDeep', n: 0, speed: 0.8, gain: 0.8, ...fading(0.3) },
    { s: 'logDrum', n: 0, speed: 0.6, gain: 1.1, ...fading(0.3) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'marimba', note: noteAt(0, 2), gain: 1.9, ...fading(0.5), ...hall },
    { s: 'tubularBells', note: noteAt(0, 3), gain: 0.7, ...fading(0.6), ...hall },
    { ...warpedBass(noteAt(0, 2), 7, 0.3), gain: 0.36 },
    { s: 'kickHard', n: 0, speed: 0.7, gain: 0.75, ...fading(0.4) },
    { s: 'logDrum', n: 1, speed: 0.55, gain: 1.1, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1.05 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'harpsichord', note: noteAt(pickByEighth(clockTune, step), 3), gain: 1.6, ...fading(0.24) },
    { s: 'marimba', note: noteAt(pickByEighth(clockTune, step), 3), gain: 1.8, ...fading(0.24) },
    { s: 'tubularBells', note: noteAt(pickByEighth(clockTune, step), 3), gain: 0.6, ...fading(0.3) },
    { ...warpedBass(noteAt(pickByEighth(clockTune, step), 2), -5, 0.2), gain: 0.5 },
    { s: 'kickHard', n: 0, gain: 0.7, ...fading(0.25) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'harpsichord', note: noteAt(pickByEighth(clockTune, step), 3), gain: 1.5, ...fading(0.35), ...hall },
    { s: 'harpsichord', note: noteAt(pickByEighth(clockTune, step), 4), gain: 1.3, ...fading(0.3), ...hall },
    { s: 'marimba', note: noteAt(pickByEighth(clockTune, step), 3), gain: 1.7, ...fading(0.3) },
    { s: 'tubularBells', note: noteAt(pickByEighth(clockTune, step), 3), gain: 0.75, ...fading(0.6), ...hall },
    { ...warpedBass(noteAt(pickByEighth(clockTune, step), 2), 12, 0.26), gain: 0.46 },
    { s: 'warDrum', n: 0, gain: 1.1, ...fading(0.5) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
