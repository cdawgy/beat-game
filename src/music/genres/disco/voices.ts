import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const glintTune = [7, 4, 9, 7, 11, 9, 7, 4]
const bowTune = [4, 6, 7, 9, 8, 7, 6, 4]
const lunging = (step: number) => (step % 8 ? 0 : -3)
const bowed = (seconds: number) => ({ attack: 0.006, release: 0.06, lasts: seconds })
const synthOctave = (note: number, seconds: number) => ({ s: 'sawtooth', note, cutoff: 750, lpenv: 2.2, lpdecay: 0.1, resonance: 4, attack: 0.002, decay: 0.1, sustain: 0.4, release: 0.03, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(lunging(step), 2), gain: 1.3, ...fading(0.18) },
    { s: 'handClap', n: 0, speed: 1.2, gain: 0.7, ...fading(0.09) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(lunging(step), 2), gain: 1.5, ...fading(0.3), ...hall },
    { s: 'cellosShort', note: noteAt(lunging(step) + 4, 2), gain: 1.1, ...fading(0.3), ...hall },
    { s: 'handClap', n: 1, gain: 1.05, ...fading(0.2) },
    { s: 'snarePop', n: 0, gain: 0.5, ...fading(0.18) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'violinsPluck', note: noteAt(pickByEighth(glintTune, step), 4), gain: 1.5, ...fading(0.14) },
    { s: 'glockenspiel', note: noteAt(pickByEighth(glintTune, step), 5), gain: 0.55, ...fading(0.14) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'violinsPluck', note: noteAt(pickByEighth(glintTune, step), 4), gain: 1.8, ...fading(0.3), ...hall },
    { s: 'glockenspiel', note: noteAt(pickByEighth(glintTune, step), 5), gain: 0.9, ...fading(0.35), ...hall },
    { s: 'glockenspiel', note: noteAt(pickByEighth(glintTune, step) + 2, 5), gain: 0.55, wait: 0.05, ...fading(0.3) },
    { s: 'tambourine', n: 0, gain: 0.55, ...fading(0.14) },
  ],
  crusherCall: (step, noteAt) => [
    { ...synthOctave(noteAt(lunging(step), 2), 0.14), gain: 0.8 },
    { ...synthOctave(noteAt(lunging(step), 3), 0.14), gain: 0.5, wait: 0.11 },
    { s: 'kickHouse', n: 0, speed: 0.8, gain: 0.85, ...fading(0.3) },
  ],
  crusherAnswer: (step, noteAt) => [
    { ...synthOctave(noteAt(lunging(step), 2), 0.24), gain: 0.95, ...hall },
    { ...synthOctave(noteAt(lunging(step), 3), 0.2), gain: 0.65, wait: 0.11 },
    { s: 'kickHouse', n: 1, speed: 0.75, gain: 1.1, ...fading(0.4) },
    { s: 'tomLow', n: 0, speed: 0.75, gain: 0.9, ...fading(0.35) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'violinsShort', note: noteAt(pickByEighth(bowTune, step), 4), gain: 1.4, ...bowed(0.18) },
    { s: 'handChimes', note: noteAt(pickByEighth(bowTune, step), 4), gain: 0.7, ...fading(0.25) },
    { s: 'kickHouse', n: 0, gain: 0.7, ...fading(0.25) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'violinsShort', note: noteAt(pickByEighth(bowTune, step), 4), gain: 1.55, ...bowed(0.3), ...hall },
    { s: 'violinsShort', note: noteAt(pickByEighth(bowTune, step), 3), gain: 1.3, ...bowed(0.3) },
    { s: 'handChimes', note: noteAt(pickByEighth(bowTune, step) + 2, 4), gain: 1, ...fading(0.45), ...hall },
    { s: 'kickHouse', n: 1, speed: 0.85, gain: 1.05, ...fading(0.4) },
    { s: 'clapWide', n: 0, gain: 0.6, ...fading(0.22) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
