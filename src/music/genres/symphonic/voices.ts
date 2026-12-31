import { fading, hall } from '../../voiceTools'
import { reese, subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const starTune = [7, 4, 9, 7, 11, 9, 14, 11]
const nightTune = [0, 1, 0, 4, 3, 1, 4, 0]
const pouncing = (step: number) => (step % 8 ? 0 : -3)
const held = (seconds: number) => ({ attack: 0.006, release: 0.1, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(pouncing(step), 2), gain: 1.35, ...fading(0.2) },
    { ...reese(noteAt(pouncing(step), 2), 600, 0.14), gain: 0.45 },
    { s: 'fieldSnare', n: 0, gain: 0.9, ...fading(0.14) },
    { s: 'tomHigh', n: 0, gain: 0.8, ...fading(0.16) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(pouncing(step), 2), gain: 1.4, ...hall },
    { s: 'timpani', note: noteAt(pouncing(step), 2), gain: 1.1, ...fading(0.3) },
    { ...reese(noteAt(pouncing(step), 2), 900, 0.22), gain: 0.5 },
    { s: 'fieldSnare', n: 1, gain: 1, ...fading(0.24) },
    { s: 'tomLow', n: 0, gain: 0.9, ...fading(0.3) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'glockenspiel', note: noteAt(pickByEighth(starTune, step), 5), gain: 0.9, ...fading(0.2) },
    { s: 'harp', note: noteAt(pickByEighth(starTune, step), 4), gain: 1.6, ...fading(0.2) },
    { s: 'sine', attack: 0.002, note: noteAt(pickByEighth(starTune, step), 4), gain: 0.2, decay: 0.1, sustain: 0, release: 0.02, lasts: 0.1 },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'glockenspiel', note: noteAt(pickByEighth(starTune, step), 5), gain: 1, ...fading(0.34), ...hall },
    { s: 'harp', note: noteAt(pickByEighth(starTune, step), 4), gain: 1.7, ...fading(0.34), ...hall },
    { s: 'violinsShort', note: noteAt(pickByEighth(starTune, step), 4), gain: 1.1, ...fading(0.26) },
    { s: 'rimClick', n: 0, speed: 1.3, gain: 1.2, ...fading(0.08) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'timpani', note: noteAt(0, 2), gain: 1.15, ...fading(0.35) },
    { s: 'cellosShort', note: noteAt(0, 2), gain: 1.3, ...fading(0.35) },
    { ...warpedBass(noteAt(0, 2), -5, 0.26), gain: 0.45 },
    { s: 'giantDrum', n: 1, speed: 0.8, gain: 0.9, ...fading(0.35) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'timpani', note: noteAt(0, 2), gain: 1.1, ...fading(0.55), ...hall },
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.2, ...held(0.42), ...hall },
    { s: 'warDrum', n: 0, speed: 0.8, gain: 1, ...fading(0.6) },
    { s: 'gong', n: 0, gain: 0.45, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(nightTune, step), 3), gain: 1.6, ...held(0.28) },
    { s: 'violinsShort', note: noteAt(pickByEighth(nightTune, step), 4), gain: 1.3, ...fading(0.28) },
    { s: 'tubularBells', note: noteAt(pickByEighth(nightTune, step), 4), gain: 0.9, ...fading(0.3) },
    { s: 'timpani', note: noteAt(0, 2), gain: 1.1, ...fading(0.4) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(nightTune, step), 3), gain: 1.7, ...held(0.4), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(nightTune, step) + 4, 3), gain: 1.2, ...held(0.4), ...hall },
    { s: 'violinsShort', note: noteAt(pickByEighth(nightTune, step), 4), gain: 1.3, ...fading(0.34) },
    { s: 'tubularBells', note: noteAt(pickByEighth(nightTune, step), 4), gain: 1, ...fading(0.5) },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    { s: 'crash', n: 0, gain: 0.45, ...fading(0.5) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
