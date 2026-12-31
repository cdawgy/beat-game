import { fading, hall, rippling } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const popTune = [4, 7, 9, 7, 4, 2, 7, 11]
const dragonTune = [0, 0, 4, 3, 2, 0, 6, 4]
const dashing = (step: number) => (step % 8 ? 0 : -3)
const square = (seconds: number) => ({ s: 'square', cutoff: 4200, attack: 0.002, decay: seconds, sustain: 0.3, release: 0.02, lasts: seconds })
const hiss = (seconds: number, gain: number) => ({ s: 'white', gain, ...fading(seconds) })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { ...square(0.14), note: noteAt(dashing(step), 3), gain: 0.55 },
    { s: 'sine', note: noteAt(dashing(step), 2), penv: 12, pdecay: 0.04, gain: 0.9, ...fading(0.14) },
    { s: 'snarePop', n: 0, speed: 1.2, gain: 0.7, ...fading(0.1) },
    hiss(0.06, 0.3),
  ],
  chargerAnswer: (step, noteAt) => [
    ...rippling([noteAt(dashing(step), 3), noteAt(dashing(step) + 2, 3), noteAt(dashing(step) + 4, 3)], 0.035, { ...square(0.16), gain: 0.5 }),
    { s: 'sine', note: noteAt(dashing(step), 2), penv: 14, pdecay: 0.05, gain: 0.9, ...fading(0.24) },
    { s: 'snarePop', n: 0, gain: 0.85, ...fading(0.2) },
    hiss(0.14, 0.35),
  ],
  shooterCall: (step, noteAt) => [
    { ...square(0.1), note: noteAt(pickByEighth(popTune, step), 4), hcutoff: 600, gain: 0.45 },
    { s: 'glockenspiel', note: noteAt(pickByEighth(popTune, step), 5), gain: 0.55, ...fading(0.16) },
    hiss(0.025, 0.3),
  ],
  shooterAnswer: (step, noteAt) => [
    ...rippling([noteAt(pickByEighth(popTune, step), 4), noteAt(pickByEighth(popTune, step) + 7, 4)], 0.05, { ...square(0.14), hcutoff: 600, gain: 0.44, ...hall }),
    { s: 'glockenspiel', note: noteAt(pickByEighth(popTune, step), 5), gain: 0.6, ...fading(0.35), ...hall },
    { s: 'rimClick', n: 0, speed: 1.5, gain: 1.1, ...fading(0.07) },
    hiss(0.06, 0.35),
  ],
  crusherCall: (_, noteAt) => [
    { ...square(0.3), note: noteAt(0, 1), cutoff: 900, gain: 0.7 },
    { s: 'sine', note: noteAt(0, 2), penv: -7, pdecay: 0.12, gain: 1.1, ...fading(0.3) },
    { s: 'giantDrum', n: 0, speed: 0.9, gain: 0.8, ...fading(0.3) },
    { s: 'brown', gain: 0.55, ...fading(0.2) },
  ],
  crusherAnswer: (_, noteAt) => [
    { ...square(0.42), note: noteAt(0, 1), cutoff: 1100, gain: 0.7, ...hall },
    { s: 'giantDrum', n: 1, speed: 0.8, gain: 1, ...fading(0.5) },
    { s: 'logDrum', n: 0, speed: 0.6, gain: 0.9, ...fading(0.3) },
    { s: 'brown', gain: 0.6, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1.05 },
  ],
  bossCall: (step, noteAt) => [
    { ...square(0.22), note: noteAt(pickByEighth(dragonTune, step), 3), gain: 0.55 },
    { ...square(0.2), note: noteAt(pickByEighth(dragonTune, step), 4), gain: 0.4 },
    { s: 'organ', note: noteAt(pickByEighth(dragonTune, step), 3), gain: 1.3, ...fading(0.3) },
    { s: 'sawtooth', note: noteAt(pickByEighth(dragonTune, step), 2), distort: 1.4, cutoff: 800, gain: 0.45, ...fading(0.22) },
    { s: 'warDrum', n: 1, gain: 1.1, ...fading(0.4) },
  ],
  bossAnswer: (step, noteAt) => [
    ...rippling([noteAt(pickByEighth(dragonTune, step), 3), noteAt(pickByEighth(dragonTune, step) + 2, 3), noteAt(pickByEighth(dragonTune, step) + 4, 3)], 0.03, { ...square(0.3), gain: 0.45, ...hall }),
    { ...square(0.24), note: noteAt(pickByEighth(dragonTune, step), 4), gain: 0.4 },
    { s: 'organ', note: noteAt(pickByEighth(dragonTune, step), 3), gain: 1.4, ...fading(0.35), ...hall },
    { s: 'sawtooth', note: noteAt(pickByEighth(dragonTune, step), 2), distort: 1.6, cutoff: 900, gain: 0.45, ...fading(0.3) },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    hiss(0.2, 0.3),
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
