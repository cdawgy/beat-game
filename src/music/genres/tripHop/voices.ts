import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const clamTune = [4, 7, 4, 2, 5, 4, 7, 9]
const kingTune = [0, 1, 0, 4, 3, 1, 0, 5]
const skating = (step: number) => (step % 8 ? 0 : 4)
const bowed = (seconds: number) => ({ attack: 0.006, release: 0.08, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'bassPluck', note: noteAt(skating(step), 2), gain: 1.4, ...fading(0.2) },
    { s: 'cellosPluck', note: noteAt(skating(step), 3), gain: 1.15, ...fading(0.16) },
    { s: 'snareBreak', n: 0, speed: 1.2, gain: 0.85, ...fading(0.1) },
    { s: 'woodblock', n: 0, speed: 0.8, gain: 0.8, ...fading(0.08) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'bassPluck', note: noteAt(skating(step), 2), gain: 1.45, ...fading(0.3), ...hall },
    { s: 'cellosShort', note: noteAt(skating(step), 3), gain: 1.15, ...fading(0.26) },
    { s: 'snareBreak', n: 1, gain: 0.95, ...fading(0.22) },
    { s: 'kickBreak', n: 0, gain: 0.7, ...fading(0.22) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'vibraphone', note: noteAt(pickByEighth(clamTune, step), 4), gain: 2.2, ...fading(0.2) },
    { s: 'rimClick', n: 1, speed: 1.4, gain: 1.1, ...fading(0.06) },
    { s: 'woodblock', n: 1, speed: 1.5, gain: 0.6, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'vibraphone', note: noteAt(pickByEighth(clamTune, step), 4), gain: 2, ...fading(0.35), ...hall },
    { s: 'harp', note: noteAt(pickByEighth(clamTune, step), 4), gain: 1.4, ...fading(0.3), ...hall },
    { s: 'rimClick', n: 1, speed: 1.2, gain: 1.3, ...fading(0.08) },
    { s: 'clapWide', n: 1, speed: 1.4, gain: 0.65, ...fading(0.12) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'cellosLong', note: noteAt(0, 2), gain: 1.3, ...bowed(0.3) },
    { s: 'bassPluck', note: noteAt(0, 1), gain: 1.2, ...fading(0.3) },
    { s: 'logDrum', n: 1, speed: 0.55, gain: 1.1, ...fading(0.3) },
    { s: 'kickDeep', n: 0, speed: 0.85, gain: 0.85, ...fading(0.3) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'cellosTremolo', note: noteAt(0, 2), gain: 1.3, ...bowed(0.45), ...hall },
    { s: 'logDrum', n: 0, speed: 0.5, gain: 1.15, ...fading(0.4) },
    { s: 'kickDeep', n: 1, speed: 0.75, gain: 0.85, ...fading(0.4) },
    { s: 'warDrum', n: 0, speed: 0.8, gain: 1, ...fading(0.55) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'violinsShort', note: noteAt(pickByEighth(kingTune, step), 3), gain: 1.55, ...bowed(0.24) },
    { s: 'cellosShort', note: noteAt(pickByEighth(kingTune, step), 2), gain: 1.45, ...bowed(0.24) },
    { s: 'vibraphone', note: noteAt(pickByEighth(kingTune, step), 4), gain: 1.3, ...fading(0.24) },
    { s: 'warDrum', n: 1, gain: 1.15, ...fading(0.35) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'violinsShort', note: noteAt(pickByEighth(kingTune, step), 3), gain: 1.5, ...bowed(0.3), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(kingTune, step), 3), gain: 1.4, ...bowed(0.34), ...hall },
    { s: 'cellosShort', note: noteAt(pickByEighth(kingTune, step), 2), gain: 1.3, ...bowed(0.28) },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.2, ...fading(0.6) },
    { s: 'anvil', n: 0, speed: 0.6, gain: 0.35, ...fading(0.3) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
