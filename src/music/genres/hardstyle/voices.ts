import { fading, hall } from '../../voiceTools'
import { organBass, subDrop, warpedBass } from '../basses'
import type { Sound } from '../../soundStage'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const cobra = [7, 8, 7, 4, 11, 8, 7, 4]
const head = [0, 1, 0, 4, 5, 4, 1, 0]
const chopped = (seconds: number) => ({ attack: 0.004, release: 0.05, lasts: seconds })
const lead = (note: number, seconds: number): Sound => ({ s: 'supersaw', note, unison: 4, detune: 0.26, spread: 0.5, cutoff: 4200, attack: 0.004, decay: 0.1, sustain: 0.75, release: 0.06, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { ...warpedBass(noteAt(step % 8 ? 0 : 1, 2), -5, 0.14), gain: 0.7 },
    { s: 'kickHard', n: 0, speed: 1.2, gain: 0.55, ...fading(0.14) },
    { s: 'snareBreak', n: 0, speed: 1.2, gain: 0.85, ...fading(0.1) },
  ],
  chargerAnswer: (step, noteAt) => [
    { ...warpedBass(noteAt(step % 8 ? 0 : 1, 2), 12, 0.24), gain: 0.6 },
    { ...organBass(noteAt(step % 8 ? 0 : 1, 2), 0.2), gain: 1.2 },
    { s: 'kickHard', n: 0, gain: 0.6, ...fading(0.24), ...hall },
    { s: 'snareBreak', n: 0, gain: 0.95, ...fading(0.24) },
    { s: 'clapWide', n: 0, gain: 0.65, ...fading(0.2) },
  ],
  shooterCall: (step, noteAt) => [
    { ...lead(noteAt(pickByEighth(cobra, step), 4), 0.12), gain: 0.55 },
    { s: 'glockenspiel', note: noteAt(pickByEighth(cobra, step), 5), gain: 1.1, ...fading(0.18) },
    { s: 'rimClick', n: 0, speed: 1.5, gain: 1.1, ...fading(0.06) },
  ],
  shooterAnswer: (step, noteAt) => [
    { ...lead(noteAt(pickByEighth(cobra, step), 4), 0.24), gain: 0.55, ...hall },
    { s: 'glockenspiel', note: noteAt(pickByEighth(cobra, step), 5), gain: 1.2, ...fading(0.3), ...hall },
    { s: 'rimClick', n: 0, speed: 1.5, gain: 1.2, ...fading(0.08) },
    { s: 'clapWide', n: 1, speed: 1.4, gain: 0.7, ...fading(0.12) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'sine', note: noteAt(0, 2), penv: 24, pdecay: 0.04, distort: 2.4, gain: 0.6, ...fading(0.3) },
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.2, ...chopped(0.3) },
    { s: 'tomLow', n: 0, speed: 0.7, gain: 1.2, ...fading(0.32) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'sine', note: noteAt(0, 2), penv: 30, pdecay: 0.06, distort: 3, gain: 0.55, ...fading(0.5) },
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.1, ...chopped(0.42), ...hall },
    { ...warpedBass(noteAt(1, 2), -7, 0.34), gain: 0.4 },
    { s: 'warDrum', n: 0, speed: 0.8, gain: 1.05, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { ...lead(noteAt(pickByEighth(head, step), 4), 0.22), gain: 0.55 },
    { s: 'choir', note: noteAt(pickByEighth(head, step), 3), gain: 1.6, ...chopped(0.24) },
    { ...warpedBass(noteAt(pickByEighth(head, step), 2), -5, 0.22), gain: 0.55 },
    { s: 'warDrum', n: 1, gain: 1.2, ...fading(0.4) },
  ],
  bossAnswer: (step, noteAt) => [
    { ...lead(noteAt(pickByEighth(head, step), 4), 0.3), gain: 0.55, ...hall },
    { ...lead(noteAt(pickByEighth(head, step), 3), 0.3), gain: 0.45 },
    { s: 'choir', note: noteAt(pickByEighth(head, step), 3), gain: 1.5, ...chopped(0.32), ...hall },
    { ...warpedBass(noteAt(pickByEighth(head, step), 2), 12, 0.3), gain: 0.48 },
    { s: 'gong', gain: 0.55, ...fading(0.8) },
    { s: 'warDrum', n: 0, speed: 0.85, gain: 1.2, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1 },
  ],
}
