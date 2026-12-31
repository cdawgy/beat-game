import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const heronTune = [7, 9, 7, 4, 7, 4, 2, 4]
const hippoTune = [0, 0, -1, 0, 3, 0, 4, 0]
const locustTune = [4, 7, 4, 9, 7, 4, 2, 0]
const piped = (seconds: number) => ({ attack: 0.01, release: 0.05, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: () => [
    { s: 'bongo', n: 1, speed: 1.15, gain: 0.85, ...fading(0.09) },
    { s: 'snareSoft', n: 0, speed: 1.15, gain: 0.55, ...fading(0.08) },
  ],
  chargerAnswer: () => [
    { s: 'bongo', n: 0, gain: 1.35, ...fading(0.22), ...hall },
    { s: 'bongo', n: 2, wait: 0.05, gain: 0.95, ...fading(0.16) },
    { s: 'snareSoft', n: 1, gain: 1.3, ...fading(0.22), ...hall },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'recorder', note: noteAt(pickByEighth(heronTune, step), 4), gain: 0.55, ...piped(0.12) },
    { s: 'cabasa', n: 1, speed: 1.2, gain: 0.5, ...fading(0.08) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'recorder', note: noteAt(pickByEighth(heronTune, step), 4), gain: 1.3, ...piped(0.28), ...hall },
    { s: 'recorder', note: noteAt(pickByEighth(heronTune, step) - 2, 4), gain: 0.8, wait: 0.03, ...piped(0.24), ...hall },
    { s: 'cabasa', n: 0, gain: 1.2, ...fading(0.18) },
  ],
  crusherCall: (step, noteAt) => [
    { s: 'didgeridoo', note: noteAt(pickByEighth(hippoTune, step), 1), gain: 0.85, ...piped(0.22) },
    { s: 'tomLow', n: 0, speed: 0.85, gain: 0.55, ...fading(0.2) },
  ],
  crusherAnswer: (step, noteAt) => [
    { s: 'didgeridoo', note: noteAt(pickByEighth(hippoTune, step), 1), gain: 1.7, ...piped(0.55), ...hall },
    { s: 'tomLow', n: 1, speed: 0.6, gain: 1.45, ...fading(0.5), ...hall },
    { s: 'tomLow', n: 0, speed: 0.75, wait: 0.08, gain: 0.8, ...fading(0.3) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'ocarina', note: noteAt(pickByEighth(locustTune, step), 4), gain: 0.65, ...piped(0.16) },
    { s: 'shaker', n: 0, speed: 1.2, gain: 0.55, ...fading(0.09) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'ocarina', note: noteAt(pickByEighth(locustTune, step), 4), gain: 1.4, ...piped(0.38), ...hall },
    { s: 'ocarina', note: noteAt(pickByEighth(locustTune, step) + 2, 4), gain: 0.9, ...piped(0.34), ...hall },
    ...[0, 1, 2, 3, 4].map((shake) => ({ s: 'shaker', n: shake % 4, wait: shake * 0.04, gain: 0.55 + shake * 0.12, ...fading(0.08) })),
    { s: 'timpani', note: noteAt(0, 2), gain: 1.5, ...fading(0.7), ...hall },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
