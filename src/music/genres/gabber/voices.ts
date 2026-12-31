import { fading, hall } from '../../voiceTools'
import { subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'
import { fallingStarVoice } from '../fallingStarVoice'
import type { Sound } from '../../soundStage'

const starTune = [7, 11, 8, 7, 4, 8, 7, 11]
const decreeTune = [0, 0, 1, 0, 4, 3, 1, 0]
const marching = (step: number) => (step % 8 ? 0 : 1)
const held = (seconds: number) => ({ attack: 0.004, release: 0.05, lasts: seconds })
const hooverNote = (note: number, seconds: number): Sound => ({ s: 'supersaw', note, unison: 6, detune: 0.55, spread: 0.5, penv: -12, pdecay: 0.11, cutoff: 3400, distort: 1, attack: 0.006, decay: 0.1, sustain: 0.8, release: 0.06, lasts: seconds })
const thud = (note: number, seconds: number): Sound => ({ s: 'sine', note, penv: 18, pdecay: 0.04, distort: 3, attack: 0.001, decay: seconds, sustain: 0.3, release: 0.02, lasts: seconds })

export const voices: EnemyVoices = {
  ...fallingStarVoice,
  chargerCall: (step, noteAt) => [
    { s: 'harpsichord', note: noteAt(marching(step), 3), gain: 1.35, ...fading(0.18) },
    { ...thud(noteAt(marching(step), 2), 0.12), gain: 0.55 },
    { s: 'snarePop', n: 0, speed: 0.85, gain: 0.8, ...fading(0.1) },
    { s: 'tomHigh', n: 0, speed: 0.8, gain: 0.85, ...fading(0.14) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'harpsichord', note: noteAt(marching(step), 3), gain: 1.3, ...fading(0.24), ...hall },
    { s: 'harpsichord', note: noteAt(marching(step) + 4, 3), gain: 1.05, ...fading(0.24), ...hall },
    { ...thud(noteAt(marching(step), 2), 0.22), gain: 0.6 },
    { s: 'kickHard', n: 0, speed: 1.1, gain: 0.7, ...fading(0.22) },
    { s: 'snarePop', n: 1, gain: 0.85, ...fading(0.2) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'harpsichord', note: noteAt(pickByEighth(starTune, step), 4), gain: 1.4, ...fading(0.16) },
    { s: 'glockenspiel', note: noteAt(pickByEighth(starTune, step), 4), gain: 0.95, ...fading(0.16) },
    { s: 'fingerCymbal', speed: 1.3, gain: 0.55, ...fading(0.08) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'harpsichord', note: noteAt(pickByEighth(starTune, step), 4), gain: 1.45, ...fading(0.3), ...hall },
    { s: 'glockenspiel', note: noteAt(pickByEighth(starTune, step), 4), gain: 1.1, ...fading(0.3), ...hall },
    { s: 'violinsPluck', note: noteAt(pickByEighth(starTune, step), 4), gain: 1.2, ...fading(0.22) },
    { s: 'whipCrack', n: 0, speed: 1.3, gain: 0.75, ...fading(0.14) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.2, ...held(0.28) },
    { ...thud(noteAt(0, 2), 0.28), gain: 0.55 },
    { s: 'kickHard', n: 0, speed: 0.75, gain: 0.8, ...fading(0.3) },
    { s: 'warDrum', n: 1, speed: 0.8, gain: 0.95, ...fading(0.35) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.1, ...held(0.4), ...hall },
    { ...thud(noteAt(0, 2), 0.45), gain: 0.55 },
    { ...warpedBass(noteAt(0, 2), 12, 0.38), gain: 0.35 },
    { s: 'giantDrum', n: 0, speed: 0.7, gain: 0.85, ...fading(0.5) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 0.95 },
  ],
  bossCall: (step, noteAt) => [
    { ...hooverNote(noteAt(pickByEighth(decreeTune, step), 3), 0.24), gain: 0.6 },
    { s: 'organ', note: noteAt(pickByEighth(decreeTune, step), 3), gain: 1.6, ...held(0.24) },
    { s: 'choir', note: noteAt(pickByEighth(decreeTune, step), 3), gain: 1.2, ...held(0.24) },
    { s: 'warDrum', n: 1, gain: 1.15, ...fading(0.4) },
  ],
  bossAnswer: (step, noteAt) => [
    { ...hooverNote(noteAt(pickByEighth(decreeTune, step), 3), 0.3), gain: 0.65, ...hall },
    { s: 'organ', note: noteAt(pickByEighth(decreeTune, step), 3), gain: 1.55, ...held(0.3), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(decreeTune, step), 4), gain: 1.3, ...held(0.3) },
    { s: 'harpsichord', note: noteAt(pickByEighth(decreeTune, step), 4), gain: 1.2, ...fading(0.3) },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    { s: 'crash', n: 1, gain: 0.45, ...fading(0.45) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
