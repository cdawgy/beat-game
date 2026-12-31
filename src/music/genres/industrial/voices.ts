import { fading, hall } from '../../voiceTools'
import { subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const nailTune = [4, 5, 4, 8, 7, 4, 5, 1]
const pressTune = [0, 0, 1, 0, 3, 1, 0, 4]
const dragging = (step: number) => (step % 8 ? 0 : 1)
const chopped = (seconds: number) => ({ attack: 0.004, release: 0.05, lasts: seconds })
const scrap = (note: number, seconds: number) => ({ s: 'sawtooth', note, fmi: 1.8, fmh: 0.5, cutoff: 700, distort: 2.6, attack: 0.002, decay: seconds, sustain: 0.3, release: 0.03, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { ...scrap(noteAt(dragging(step), 2), 0.16), gain: 0.55 },
    { s: 'cellosShort', note: noteAt(dragging(step), 2), gain: 1.4, ...fading(0.18) },
    { s: 'fieldSnare', n: 0, gain: 0.95, ...fading(0.12) },
    { s: 'brakeDrum', n: 0, speed: 1.1, gain: 0.45, ...fading(0.1) },
  ],
  chargerAnswer: (step, noteAt) => [
    { ...scrap(noteAt(dragging(step), 2), 0.28), gain: 0.55, ...hall },
    { s: 'cellosShort', note: noteAt(dragging(step), 2), gain: 1.3, ...fading(0.26) },
    { s: 'cellosShort', note: noteAt(dragging(step) + 4, 2), gain: 1, ...fading(0.26) },
    { s: 'snarePop', n: 0, speed: 0.85, gain: 0.85, ...fading(0.2) },
    { s: 'anvil', n: 1, gain: 0.35, ...fading(0.3) },
    { s: 'tomLow', n: 0, speed: 0.8, gain: 0.95, ...fading(0.24) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'harpsichord', note: noteAt(pickByEighth(nailTune, step), 4), gain: 1.6, ...fading(0.16) },
    { s: 'anvil', n: 2, speed: 1.5, gain: 0.3, ...fading(0.08) },
    { s: 'rimClick', n: 0, speed: 1.1, gain: 1.1, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'harpsichord', note: noteAt(pickByEighth(nailTune, step), 4), gain: 1.5, ...fading(0.3), ...hall },
    { s: 'violinsShort', note: noteAt(pickByEighth(nailTune, step), 4), gain: 1.3, ...fading(0.26), ...hall },
    { s: 'anvil', n: 2, speed: 1.3, gain: 0.42, ...fading(0.2) },
    { s: 'rimClick', n: 1, speed: 1.2, gain: 1.2, ...fading(0.08) },
    { s: 'snarePop', n: 1, speed: 1.5, gain: 0.65, ...fading(0.1) },
  ],
  crusherCall: (_, noteAt) => [
    { ...scrap(noteAt(0, 1), 0.34), cutoff: 450, gain: 0.6 },
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.3, ...chopped(0.3) },
    { s: 'giantDrum', n: 0, speed: 0.85, gain: 1.05, ...fading(0.35) },
    { s: 'brakeDrum', n: 1, speed: 0.55, gain: 0.45, ...fading(0.3) },
  ],
  crusherAnswer: (_, noteAt) => [
    { ...warpedBass(noteAt(0, 2), 12, 0.38), gain: 0.42 },
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.1, ...chopped(0.45), ...hall },
    { s: 'giantDrum', n: 1, speed: 0.75, gain: 1.1, ...fading(0.6) },
    { s: 'anvil', n: 0, speed: 0.6, gain: 0.5, ...fading(0.5) },
    { s: 'kickHard', n: 0, speed: 0.75, gain: 0.75, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1.02 },
  ],
  bossCall: (step, noteAt) => [
    { ...scrap(noteAt(pickByEighth(pressTune, step), 2), 0.22), gain: 0.55 },
    { s: 'organ', note: noteAt(pickByEighth(pressTune, step), 3), gain: 1.7, ...chopped(0.24) },
    { s: 'choir', note: noteAt(pickByEighth(pressTune, step), 3), gain: 1.3, ...chopped(0.26) },
    { s: 'giantDrum', n: 0, gain: 1.15, ...fading(0.35) },
    { s: 'anvil', n: 1, gain: 0.35, ...fading(0.2) },
  ],
  bossAnswer: (step, noteAt) => [
    { ...scrap(noteAt(pickByEighth(pressTune, step), 2), 0.3), gain: 0.5, ...hall },
    { s: 'organ', note: noteAt(pickByEighth(pressTune, step), 3), gain: 1.5, ...chopped(0.3), ...hall },
    { s: 'organ', note: noteAt(pickByEighth(pressTune, step), 4), gain: 1.3, ...chopped(0.28), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(pressTune, step), 3), gain: 1.3, ...chopped(0.35), ...hall },
    { s: 'warDrum', n: 0, speed: 0.85, gain: 1.2, ...fading(0.6) },
    { s: 'brakeDrum', n: 1, speed: 0.7, gain: 0.5, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
