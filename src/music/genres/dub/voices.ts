import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const dripTune = [4, 2, 4, 5, 7, 5, 4, 2]
const batTune = [7, 4, 6, 4, 3, 2, 4, 0]
const prowling = (step: number) => (step % 8 ? 0 : -3)
const blown = (seconds: number) => ({ attack: 0.012, release: 0.08, lasts: seconds })
const echoing = { delay: 0.4, delaysync: 3 / 8, delayfeedback: 0.4 }

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'snareDub', n: 0, speed: 1.2, gain: 0.8, ...fading(0.1) },
    { s: 'cellosPluck', note: noteAt(prowling(step), 2), gain: 1.3, ...fading(0.18) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'snareDub', n: 1, gain: 1.15, ...fading(0.28), ...hall },
    { s: 'cellosPluck', note: noteAt(prowling(step), 2), gain: 1.6, ...fading(0.35), ...hall },
    { s: 'cellosPluck', note: noteAt(prowling(step) + 4, 2), gain: 1.1, ...fading(0.3) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'ocarina', note: noteAt(pickByEighth(dripTune, step), 4), gain: 0.9, ...blown(0.14) },
    { s: 'fingerCymbal', speed: 1.2, gain: 0.3, ...fading(0.1) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'ocarina', note: noteAt(pickByEighth(dripTune, step), 4), gain: 1.4, ...blown(0.28), ...hall },
    { s: 'ocarina', note: noteAt(pickByEighth(dripTune, step) - 2, 4), gain: 0.8, ...blown(0.28), ...hall },
    { s: 'fingerCymbal', gain: 0.6, ...fading(0.4), ...hall },
  ],
  drifterCall: () => [{ s: 'cymbalScrape', speed: 1.8, gain: 0.35, ...fading(0.18) }],
  drifterAnswer: () => [{ s: 'cymbalScrape', speed: 1.4, gain: 0.65, ...fading(0.5), ...echoing }],
  crusherCall: (step, noteAt) => [
    { s: 'didgeridoo', note: noteAt(prowling(step), 1), gain: 1.2, ...blown(0.26) },
    { s: 'sine', note: noteAt(prowling(step), 2), gain: 0.6, ...blown(0.24) },
  ],
  crusherAnswer: (step, noteAt) => [
    { s: 'didgeridoo', note: noteAt(prowling(step), 1), gain: 1.7, ...blown(0.5), ...hall },
    { s: 'didgeridoo', note: noteAt(prowling(step), 2), gain: 0.7, ...blown(0.45) },
    { s: 'sine', note: noteAt(prowling(step), 2), gain: 1, ...blown(0.45) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'recorder', note: noteAt(pickByEighth(batTune, step), 4), gain: 0.9, ...blown(0.18), ...echoing },
    { s: 'choir', note: noteAt(pickByEighth(batTune, step), 3), gain: 1.1, ...blown(0.2), ...echoing },
    { s: 'giantDrum', n: 0, speed: 1.2, gain: 0.6, ...fading(0.22), ...echoing },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'recorder', note: noteAt(pickByEighth(batTune, step), 4), gain: 1.3, ...blown(0.34), ...echoing, ...hall },
    { s: 'choir', note: noteAt(pickByEighth(batTune, step), 3), gain: 1.6, ...blown(0.36), ...echoing, ...hall },
    { s: 'choir', note: noteAt(pickByEighth(batTune, step) + 2, 3), gain: 1.1, ...blown(0.36), ...echoing },
    { s: 'giantDrum', n: 1, speed: 0.8, gain: 1.3, ...fading(0.55), ...echoing },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
