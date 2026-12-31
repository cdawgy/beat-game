import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const coilTune = [7, 8, 7, 4, 10, 8, 7, 5]
const engineTune = [0, 0, 3, 0, 5, 3, 0, 2]
const ramming = (step: number) => (step % 8 ? 0 : 3)
const chopped = (seconds: number) => ({ attack: 0.004, release: 0.05, lasts: seconds })
const guitar = (note: number, seconds: number) => ({ s: 'sawtooth', note, distort: 3, cutoff: 1800, attack: 0.002, decay: seconds, sustain: 0.35, release: 0.03, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { ...guitar(noteAt(ramming(step), 2), 0.14), gain: 0.45 },
    { ...guitar(noteAt(ramming(step), 2) + 7, 0.14), gain: 0.35 },
    { s: 'cellosShort', note: noteAt(ramming(step), 2), gain: 1.2, ...fading(0.16) },
    { s: 'snarePop', n: 0, gain: 0.85, ...fading(0.1) },
    { s: 'tightKick', n: 0, gain: 0.7, ...fading(0.1) },
  ],
  chargerAnswer: (step, noteAt) => [
    { ...guitar(noteAt(ramming(step), 2), 0.28), cutoff: 2600, gain: 0.45, ...hall },
    { ...guitar(noteAt(ramming(step), 2) + 7, 0.28), cutoff: 2600, gain: 0.35 },
    { s: 'cellosShort', note: noteAt(ramming(step), 2), gain: 1.25, ...fading(0.26) },
    { s: 'snarePop', n: 1, gain: 0.95, ...fading(0.2) },
    { s: 'crash', n: 1, gain: 0.35, ...fading(0.3) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'violinsShort', note: noteAt(pickByEighth(coilTune, step), 4), gain: 1.7, ...fading(0.14) },
    { s: 'square', note: noteAt(pickByEighth(coilTune, step), 4), cutoff: 3000, distort: 1.2, gain: 0.22, ...fading(0.14) },
    { s: 'rimClick', n: 0, speed: 1.4, gain: 1.15, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'violinsShort', note: noteAt(pickByEighth(coilTune, step), 4), gain: 1.55, ...fading(0.3), ...hall },
    { s: 'organ', note: noteAt(pickByEighth(coilTune, step), 4), gain: 1.3, ...chopped(0.22), ...hall },
    { s: 'square', note: noteAt(pickByEighth(coilTune, step), 4), cutoff: 3400, distort: 1.4, gain: 0.22, ...fading(0.26) },
    { s: 'ride', n: 2, gain: 0.7, ...fading(0.25) },
    { s: 'rimClick', n: 0, speed: 1.3, gain: 1.25, ...fading(0.08) },
  ],
  crusherCall: (_, noteAt) => [
    { ...guitar(noteAt(0, 1), 0.32), cutoff: 1200, gain: 0.55 },
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.3, ...chopped(0.3) },
    { s: 'tightKick', n: 0, speed: 0.75, gain: 0.8, ...fading(0.25) },
    { s: 'tomLow', n: 0, speed: 0.65, gain: 1.25, ...fading(0.35) },
  ],
  crusherAnswer: (_, noteAt) => [
    { ...guitar(noteAt(0, 1), 0.45), cutoff: 1600, gain: 0.55, ...hall },
    { ...guitar(noteAt(0, 1) + 7, 0.45), gain: 0.35 },
    { s: 'giantDrum', n: 1, speed: 0.8, gain: 1.1, ...fading(0.6) },
    { s: 'crash', n: 0, speed: 0.8, gain: 0.4, ...fading(0.6) },
    { s: 'anvil', n: 0, speed: 0.6, gain: 0.35, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1.02 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'organ', note: noteAt(pickByEighth(engineTune, step), 3), gain: 1.7, ...chopped(0.24) },
    { s: 'violinsShort', note: noteAt(pickByEighth(engineTune, step), 4), gain: 1.3, ...fading(0.24) },
    { ...guitar(noteAt(pickByEighth(engineTune, step), 2), 0.22), gain: 0.45 },
    { s: 'choir', note: noteAt(pickByEighth(engineTune, step), 3), gain: 1.2, ...chopped(0.24) },
    { s: 'warDrum', n: 1, gain: 1.15, ...fading(0.4) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'organ', note: noteAt(pickByEighth(engineTune, step), 3), gain: 1.5, ...chopped(0.3), ...hall },
    { s: 'organ', note: noteAt(pickByEighth(engineTune, step), 4), gain: 1.35, ...chopped(0.28), ...hall },
    { s: 'violinsShort', note: noteAt(pickByEighth(engineTune, step), 4), gain: 1.3, ...fading(0.35) },
    { ...guitar(noteAt(pickByEighth(engineTune, step), 2), 0.3), cutoff: 2600, gain: 0.45 },
    { s: 'choir', note: noteAt(pickByEighth(engineTune, step), 3), gain: 1.25, ...chopped(0.32), ...hall },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    { s: 'crash', n: 0, gain: 0.4, ...fading(0.5) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
