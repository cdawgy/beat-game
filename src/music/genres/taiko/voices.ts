import { fading, hall } from '../../voiceTools'
import { subDrop, warpedBass } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const arrowTune = [4, 7, 5, 9, 7, 11, 9, 7]
const watchTune = [0, 0, 1, 4, 3, 0, 1, 0]
const running = (step: number) => (step % 8 ? 0 : -3)
const held = (seconds: number) => ({ attack: 0.005, release: 0.08, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { s: 'bassPluck', note: noteAt(running(step), 2), gain: 1.4, ...fading(0.2) },
    { s: 'frameDrum', n: 0, gain: 1.1, ...fading(0.16) },
    { s: 'tomHigh', n: 0, speed: step % 8 ? 1.15 : 0.95, gain: 0.9, ...fading(0.18) },
  ],
  chargerAnswer: (step, noteAt) => [
    { s: 'bassPluck', note: noteAt(running(step), 2), gain: 1.5, ...fading(0.3), ...hall },
    { s: 'cellosShort', note: noteAt(running(step), 2), gain: 1.2, ...hall },
    { s: 'warDrum', n: 1, speed: 1.2, gain: 1.05, ...fading(0.3) },
    { s: 'fieldSnare', n: 2, gain: 0.85, ...fading(0.2) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'danTranh', note: noteAt(pickByEighth(arrowTune, step), 4), gain: 1.8, ...fading(0.2) },
    { s: 'woodblock', n: 0, speed: 1.3, gain: 1, ...fading(0.08) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'danTranh', note: noteAt(pickByEighth(arrowTune, step), 4), gain: 1.8, ...fading(0.34), ...hall },
    { s: 'recorder', note: noteAt(pickByEighth(arrowTune, step), 4), gain: 1.1, ...held(0.24), ...hall },
    { s: 'woodblock', n: 1, speed: 1.2, gain: 1.1, ...fading(0.1) },
    { s: 'whipCrack', n: 0, speed: 1.2, gain: 0.8, ...fading(0.2) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'timpani', note: noteAt(0, 1), gain: 1.1, ...fading(0.35) },
    { ...warpedBass(noteAt(0, 2), -5, 0.26), gain: 0.45 },
    { s: 'giantDrum', n: 1, speed: 0.8, gain: 0.95, ...fading(0.35) },
    { s: 'logDrum', n: 1, speed: 0.6, gain: 0.8, ...fading(0.25) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'timpani', note: noteAt(0, 1), gain: 1, ...fading(0.5), ...hall },
    { s: 'giantDrum', n: 0, speed: 0.7, gain: 0.85, ...fading(0.5) },
    { s: 'warDrum', n: 0, speed: 0.8, gain: 1, ...fading(0.6), ...hall },
    { s: 'gong', n: 0, speed: 0.9, gain: 0.45, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(watchTune, step), 3), gain: 1.6, ...held(0.26) },
    { s: 'danTranh', note: noteAt(pickByEighth(watchTune, step), 3), gain: 1.3, ...fading(0.26) },
    { s: 'warDrum', n: 1, gain: 1.3, ...fading(0.4) },
    { s: 'fieldSnare', n: 0, gain: 0.8, ...fading(0.16) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(watchTune, step), 3), gain: 1.6, ...held(0.34), ...hall },
    { s: 'recorder', note: noteAt(pickByEighth(watchTune, step), 4), gain: 1.3, ...held(0.3), ...hall },
    { s: 'danTranh', note: noteAt(pickByEighth(watchTune, step), 3), gain: 1.3, ...fading(0.34) },
    { ...warpedBass(noteAt(pickByEighth(watchTune, step), 2), 12, 0.3), gain: 0.45 },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.25, ...fading(0.6) },
    { s: 'giantDrum', n: 2, gain: 0.8, ...fading(0.5) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.05 },
  ],
}
