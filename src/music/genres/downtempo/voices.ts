import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const lanternTune = [7, 4, 9, 7, 4, 6, 7, 11]
const brideTune = [0, 4, 3, 1, 0, 3, 5, 4]
const lunging = (step: number) => (step % 8 ? 0 : -3)
const blown = (seconds: number) => ({ attack: 0.008, release: 0.08, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'marimba', note: noteAt(lunging(step), 2), gain: 1.55, ...fading(0.2) },
    { s: 'bassPluck', note: noteAt(lunging(step), 2), gain: 1.1, ...fading(0.18) },
    { s: 'conga', n: 0, speed: 1.1, gain: 1, ...fading(0.14) },
    { s: 'rimClick', n: 0, speed: 0.85, gain: 0.85, ...fading(0.08) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'marimba', note: noteAt(lunging(step), 2), gain: 1.65, ...fading(0.3), ...hall },
    { s: 'marimba', note: noteAt(lunging(step) + 4, 2), gain: 1.1, ...fading(0.28) },
    { s: 'bassPluck', note: noteAt(lunging(step), 2), gain: 1.15, ...fading(0.26) },
    { s: 'conga', n: 2, speed: 0.85, gain: 1.05, ...fading(0.22) },
    { s: 'clapWide', n: 0, gain: 0.6, ...fading(0.18) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'flute', note: noteAt(pickByEighth(lanternTune, step), 4), gain: 1.5, ...blown(0.18) },
    { s: 'fingerCymbal', gain: 0.5, ...fading(0.14) },
    { s: 'bongo', n: 1, speed: 1.3, gain: 0.9, ...fading(0.08) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'flute', note: noteAt(pickByEighth(lanternTune, step), 4), gain: 1.55, ...blown(0.28), ...hall },
    { s: 'vibraphone', note: noteAt(pickByEighth(lanternTune, step), 4), gain: 1.8, ...fading(0.3), ...hall },
    { s: 'fingerCymbal', gain: 0.6, ...fading(0.2) },
    { s: 'rimClick', n: 0, speed: 1.3, gain: 1.2, ...fading(0.08) },
    { s: 'bongo', n: 0, speed: 1.2, gain: 0.95, ...fading(0.12) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'cellosPluck', note: noteAt(0, 2), gain: 1.4, ...fading(0.32) },
    { s: 'logDrum', n: 0, speed: 0.6, gain: 1.15, ...fading(0.3) },
    { s: 'conga', n: 2, speed: 0.55, gain: 1.05, ...fading(0.28) },
    { s: 'kickDeep', n: 0, speed: 0.85, gain: 0.85, ...fading(0.3) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'cellosPluck', note: noteAt(0, 2), gain: 1.45, ...fading(0.45), ...hall },
    { s: 'logDrum', n: 1, speed: 0.45, gain: 1.15, ...fading(0.42) },
    { s: 'giantDrum', n: 0, speed: 0.75, gain: 0.95, ...fading(0.5) },
    { s: 'kickDeep', n: 1, speed: 0.75, gain: 0.8, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(brideTune, step), 3), gain: 1.55, ...blown(0.26) },
    { s: 'marimba', note: noteAt(pickByEighth(brideTune, step), 4), gain: 1.4, ...fading(0.22) },
    { s: 'flute', note: noteAt(pickByEighth(brideTune, step), 4), gain: 1, ...blown(0.22) },
    { s: 'warDrum', n: 1, gain: 1.1, ...fading(0.35) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(brideTune, step), 3), gain: 1.65, ...blown(0.32), ...hall },
    { s: 'marimba', note: noteAt(pickByEighth(brideTune, step), 4), gain: 1.4, ...fading(0.3), ...hall },
    { s: 'flute', note: noteAt(pickByEighth(brideTune, step), 4), gain: 1.1, ...blown(0.3) },
    { s: 'cellosShort', note: noteAt(pickByEighth(brideTune, step), 2), gain: 1.25, ...blown(0.28) },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    { s: 'gong', gain: 0.35, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
