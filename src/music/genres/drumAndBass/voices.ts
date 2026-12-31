import { fading, hall, pulsing } from '../../voiceTools'
import { neuroBass, reese, subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const signalTune = [7, 9, 7, 4, 8, 7, 11, 9]
const wrathTune = [0, 1, 4, 3, 0, 4, 5, 1]
const pouncing = (step: number) => (step % 8 ? 0 : 1)
const churning = pulsing(24)
const sung = (seconds: number) => ({ begin: 0.06, attack: 0.004, release: 0.1, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(pouncing(step), 3), gain: 1.5, ...fading(0.14) },
    { s: 'snareSteel', n: 0, speed: 1.2, gain: 0.72, ...fading(0.1) },
    { s: 'giantDrum', n: 2, speed: 1.3, gain: 1.03, ...fading(0.14) },
    { ...neuroBass(noteAt(pouncing(step), 3), 2600, 0.09), gain: 0.1 },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'cellosShort', note: noteAt(pouncing(step), 3), gain: 1.3, ...fading(0.22), ...hall },
    { s: 'snareSteel', n: 0, gain: 0.61, ...fading(0.24) },
    { s: 'warDrum', n: 1, speed: 1.2, gain: 0.97, ...fading(0.28) },
    { s: 'anvil', n: 2, speed: 1.1, gain: 0.54, ...fading(0.14) },
    { ...neuroBass(noteAt(pouncing(step), 3), 3400, 0.18), gain: 0.12 },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'violinsShort', note: noteAt(pickByEighth(signalTune, step), 4), gain: 1.72, ...fading(0.12) },
    { s: 'piano', note: noteAt(pickByEighth(signalTune, step), 4), gain: 1.12, ...fading(0.14) },
    { s: 'hatTight', n: 1, gain: 0.66, ...fading(0.05) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'violinsShort', note: noteAt(pickByEighth(signalTune, step), 4), gain: 1.5, ...fading(0.2), ...hall },
    { s: 'piano', note: noteAt(pickByEighth(signalTune, step), 4), gain: 1.26, ...fading(0.26), ...hall },
    { s: 'brakeDrum', n: 0, speed: 1.6, gain: 0.75, ...fading(0.12) },
    { s: 'snareSteel', n: 1, speed: 1.6, gain: 0.5, ...fading(0.08) },
    { s: 'crash', n: 1, begin: 0.02, gain: 0.65, ...fading(0.14) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'giantDrum', n: 1, speed: 0.8, gain: 0.85, ...fading(0.35) },
    { s: 'kickDeep', n: 1, speed: 0.85, gain: 0.47, ...fading(0.28) },
    { s: 'cellosShort', note: noteAt(0, 2), gain: 0.83, ...fading(0.24) },
    { ...reese(noteAt(0, 2), 1400, 0.28), ...churning, gain: 1.79 },
    { ...subDrop(noteAt(0, 2), 0.3), gain: 0.8 },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'giantDrum', n: 0, speed: 0.7, gain: 0.76, ...fading(0.5) },
    { s: 'warDrum', n: 1, speed: 0.8, gain: 0.9, ...fading(0.6), ...hall },
    { s: 'cellosShort', note: noteAt(0, 2), gain: 0.85, ...fading(0.34), ...hall },
    { s: 'brakeDrum', n: 1, speed: 0.6, gain: 0.41, ...fading(0.3) },
    { ...reese(noteAt(0, 2), 2200, 0.42), ...churning, gain: 2.24 },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1.19 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(wrathTune, step), 3), gain: 1.49, ...sung(0.22) },
    { s: 'violinsShort', note: noteAt(pickByEighth(wrathTune, step), 4), gain: 1.35, ...fading(0.2) },
    { ...neuroBass(noteAt(pickByEighth(wrathTune, step), 2), 1400, 0.22), ...churning, gain: 0.34 },
    { s: 'giantDrum', n: 1, speed: 0.9, gain: 1.16, ...fading(0.4) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(wrathTune, step), 3), gain: 1.46, ...sung(0.32), ...hall },
    { s: 'violinsShort', note: noteAt(pickByEighth(wrathTune, step), 4), gain: 1.2, ...fading(0.3), ...hall },
    { ...neuroBass(noteAt(pickByEighth(wrathTune, step), 2), 2400, 0.38), ...churning, gain: 0.38 },
    { s: 'giantDrum', n: 0, speed: 0.8, gain: 1.23, ...fading(0.6) },
    { s: 'crash', n: 0, begin: 0.02, gain: 0.54, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.3 },
  ],
}
