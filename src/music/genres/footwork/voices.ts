import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const heraldTune = [0, 2, 4, 2, 6, 4, 3, 1]
const windTune = [0, -2, 0, 2, 3, 2, 0, -1]
const blown = (seconds: number) => ({ attack: 0.012, release: 0.08, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'fieldSnare', n: 0, speed: 1.3, gain: 0.4, ...fading(0.08) },
    { s: 'cellosPluck', note: noteAt(step % 8 ? 4 : 0, 2), gain: 0.65, ...fading(0.12) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'fieldSnare', n: 0, gain: 1.2, ...fading(0.28), ...hall },
    { s: 'fieldSnare', n: 1, wait: 0.05, gain: 0.7, ...fading(0.18) },
    { s: 'cellosPluck', note: noteAt(step % 8 ? 4 : 0, 2), gain: 1.4, ...fading(0.35), ...hall },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'recorder', note: noteAt(pickByEighth(heraldTune, step), 4), gain: 0.4, ...blown(0.1) },
    { s: 'sideStick', speed: 1.2, gain: 0.45, ...fading(0.05) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'recorder', note: noteAt(pickByEighth(heraldTune, step), 4), gain: 1.15, ...blown(0.32), ...hall },
    { s: 'recorder', note: noteAt(pickByEighth(heraldTune, step) - 2, 4), gain: 0.65, ...blown(0.28) },
    { s: 'sideStick', gain: 1.35, ...fading(0.12), ...hall },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'didgeridoo', note: noteAt(0, 1), gain: 0.65, ...blown(0.24) },
    { s: 'giantDrum', n: 1, speed: 1.1, gain: 0.55, ...fading(0.2) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'didgeridoo', note: noteAt(0, 1), gain: 1.4, ...blown(0.55), ...hall },
    { s: 'giantDrum', n: 0, speed: 0.75, gain: 1.45, ...fading(0.55), ...hall },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 0.95 },
  ],
  drifterCall: () => [{ s: 'bellTree', speed: 1.5, gain: 0.22, ...fading(0.18) }],
  drifterAnswer: () => [
    { s: 'bellTree', gain: 0.75, ...fading(0.7), ...hall },
    { s: 'bellTree', speed: 0.8, wait: 0.08, gain: 0.4, ...fading(0.45) },
  ],
  bossCall: (step, noteAt) => [
    { s: 'violinsTremolo', note: noteAt(pickByEighth(windTune, step), 4), gain: 0.6, ...blown(0.2) },
    { s: 'warDrum', n: 1, gain: 0.45, ...fading(0.18) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'violinsTremolo', note: noteAt(pickByEighth(windTune, step), 4), gain: 1.25, ...blown(0.5), ...hall },
    { s: 'didgeridoo', note: noteAt(0, 1), gain: 1.2, ...blown(0.5) },
    { s: 'warDrum', n: 0, gain: 1.35, ...fading(0.6), ...hall },
    { s: 'gong', speed: 0.9, gain: 0.6, ...fading(1), ...hall },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
