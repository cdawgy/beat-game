import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const dartTune = [4, 7, 8, 4, 6, 7, 2, 4]
const masqueTune = [4, 5, 4, 0, 6, 7, 3, 4]
const lunging = (step: number) => (step % 8 ? 0 : -3)
const voiceHeld = (seconds: number) => ({ attack: 0.012, release: 0.08, lasts: seconds })
const logTone = (note: number, seconds: number) => ({ s: 'sine', note, fmi: 2.2, fmh: 1, fmdecay: 0.09, fmsustain: 0.1, penv: 10, pdecay: 0.035, attack: 0.002, decay: seconds, sustain: 0.1, release: 0.04, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: () => [
    { s: 'bongo', n: 0, gain: 1, ...fading(0.14) },
    { s: 'snareSoft', n: 0, speed: 1.2, gain: 0.8, ...fading(0.1) },
  ],
  chargerAnswer: () => [
    { s: 'bongo', n: 1, gain: 1.15, ...fading(0.22), ...hall },
    { s: 'bongo', n: 2, speed: 0.85, wait: 0.06, gain: 0.95, ...fading(0.2) },
    { s: 'snareSoft', n: 1, gain: 1.15, ...fading(0.24), ...hall },
    { s: 'tomHigh', n: 0, gain: 0.7, ...fading(0.24) },
  ],
  shooterCall: (step, noteAt) => [
    { s: 'marimba', note: noteAt(pickByEighth(dartTune, step), 4), gain: 1.7, ...fading(0.16) },
    { s: 'rimClick', n: 0, speed: 1.3, gain: 0.9, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { s: 'marimba', note: noteAt(pickByEighth(dartTune, step), 4), gain: 2, ...fading(0.3), ...hall },
    { s: 'marimba', note: noteAt(pickByEighth(dartTune, step), 3), gain: 1.1, wait: 0.03, ...fading(0.25), ...hall },
    { s: 'rimClick', n: 1, gain: 1.3, ...fading(0.09) },
    { s: 'shaker', n: 0, gain: 0.6, ...fading(0.14) },
  ],
  crusherCall: (step, noteAt) => [
    { ...logTone(noteAt(lunging(step), 2), 0.24), gain: 0.85 },
    { s: 'logDrum', n: 0, speed: 0.8, gain: 0.9, ...fading(0.25) },
    { s: 'kickDeep', n: 0, gain: 0.8, ...fading(0.3) },
  ],
  crusherAnswer: (step, noteAt) => [
    { ...logTone(noteAt(lunging(step), 2), 0.4), gain: 1.05, ...hall },
    { s: 'logDrum', n: 1, speed: 0.7, gain: 1.2, ...fading(0.4) },
    { s: 'kickDeep', n: 1, speed: 0.85, gain: 1.1, ...fading(0.4) },
    { s: 'tomLow', n: 0, speed: 0.8, gain: 0.8, ...fading(0.3) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
  bossCall: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(masqueTune, step), 3), gain: 1.5, ...voiceHeld(0.22) },
    { s: 'ocarina', note: noteAt(pickByEighth(masqueTune, step), 4), gain: 0.7, ...voiceHeld(0.2) },
    { s: 'logDrum', n: 0, gain: 0.9, ...fading(0.25) },
  ],
  bossAnswer: (step, noteAt) => [
    { s: 'choir', note: noteAt(pickByEighth(masqueTune, step), 3), gain: 1.7, ...voiceHeld(0.34), ...hall },
    { s: 'choir', note: noteAt(pickByEighth(masqueTune, step) + 2, 3), gain: 1.2, ...voiceHeld(0.34), ...hall },
    { s: 'ocarina', note: noteAt(pickByEighth(masqueTune, step), 4), gain: 1, ...voiceHeld(0.3), ...hall },
    { s: 'logDrum', n: 1, speed: 0.75, gain: 1.3, ...fading(0.45) },
    { s: 'kickDeep', n: 1, gain: 1, ...fading(0.4) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 0.95 },
  ],
}
