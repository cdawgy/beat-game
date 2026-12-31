import { fading, hall } from '../../voiceTools'
import { subDrop } from '../basses'
import { pickByEighth, type EnemyVoices } from '../enemyVoice'

const urchinTune = [7, 8, 7, 4, 7, 10, 8, 7]
const kingTune = [0, 0, 1, 0, 4, 3, 1, 0]
const lunging = (step: number) => (step % 8 ? 0 : 7)

const squelch = (note: number, brightness: number, seconds: number) => ({ s: 'sawtooth', note, cutoff: brightness, resonance: 14, lpenv: 4, lpdecay: 0.12, ftype: '24db', distort: 1.6, attack: 0.002, decay: 0.1, sustain: 0.6, release: 0.03, lasts: seconds })

export const voices: EnemyVoices = {
  chargerCall: (step, noteAt) => [
    { ...squelch(noteAt(lunging(step), 2), 500, 0.16), gain: 0.85 },
    { s: 'clapWide', n: 0, speed: 1.2, gain: 0.8, ...fading(0.1) },
    { s: 'tomHigh', n: 0, speed: 1.1, gain: 0.9, ...fading(0.14) },
  ],
  chargerAnswer: (step, noteAt) => [
    { ...squelch(noteAt(lunging(step), 2), 900, 0.26), gain: 0.9, ...hall },
    { s: 'snarePop', n: 0, gain: 0.95, ...fading(0.2) },
    { s: 'clapWide', n: 1, gain: 0.75, ...fading(0.18) },
    { s: 'tomLow', n: 0, speed: 1.1, gain: 1, ...fading(0.24) },
  ],
  shooterCall: (step, noteAt) => [
    { ...squelch(noteAt(pickByEighth(urchinTune, step), 4), 1500, 0.12), gain: 0.62 },
    { s: 'rimClick', n: 0, speed: 1.5, gain: 1.2, ...fading(0.05) },
    { s: 'hatTight', n: 1, gain: 0.7, ...fading(0.05) },
  ],
  shooterAnswer: (step, noteAt) => [
    { ...squelch(noteAt(pickByEighth(urchinTune, step), 4), 2600, 0.24), gain: 0.68, ...hall },
    { ...squelch(noteAt(pickByEighth(urchinTune, step), 5), 1800, 0.18), gain: 0.35 },
    { s: 'rimClick', n: 0, speed: 1.4, gain: 1.3, ...fading(0.08) },
    { s: 'clapWide', n: 1, speed: 1.4, gain: 0.75, ...fading(0.12) },
    { s: 'hatOpen', n: 0, gain: 0.55, ...fading(0.14) },
  ],
  crusherCall: (_, noteAt) => [
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.35, attack: 0.004, release: 0.05, lasts: 0.3 },
    { ...squelch(noteAt(0, 1), 260, 0.26), gain: 0.75 },
    { s: 'kickHard', n: 0, speed: 0.8, gain: 0.8, ...fading(0.3) },
    { s: 'tomLow', n: 0, speed: 0.7, gain: 1.15, ...fading(0.3) },
  ],
  crusherAnswer: (_, noteAt) => [
    { s: 'organPedal', note: noteAt(0, 2), gain: 1.2, attack: 0.004, release: 0.08, lasts: 0.45, ...hall },
    { ...squelch(noteAt(0, 1), 500, 0.4), gain: 0.8 },
    { s: 'kickHard', n: 1, speed: 0.7, gain: 0.75, ...fading(0.4) },
    { s: 'warDrum', n: 0, speed: 0.8, gain: 1, ...fading(0.55) },
    { ...subDrop(noteAt(0, 2), 0.5), gain: 1 },
  ],
  bossCall: (step, noteAt) => [
    { ...squelch(noteAt(pickByEighth(kingTune, step), 3), 900, 0.22), gain: 0.85 },
    { s: 'organ', note: noteAt(pickByEighth(kingTune, step), 3), gain: 1.55, attack: 0.004, release: 0.05, lasts: 0.24 },
    { s: 'choir', note: noteAt(pickByEighth(kingTune, step), 3), gain: 1.3, attack: 0.006, release: 0.1, lasts: 0.24 },
    { s: 'warDrum', n: 1, gain: 1.2, ...fading(0.35) },
  ],
  bossAnswer: (step, noteAt) => [
    { ...squelch(noteAt(pickByEighth(kingTune, step), 3), 2000, 0.3), gain: 0.9, ...hall },
    { s: 'organ', note: noteAt(pickByEighth(kingTune, step), 3), gain: 1.6, attack: 0.004, release: 0.08, lasts: 0.3, ...hall },
    { s: 'choir', note: noteAt(pickByEighth(kingTune, step), 4), gain: 1.4, attack: 0.006, release: 0.12, lasts: 0.32 },
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1.25, ...fading(0.6) },
    { s: 'gong', gain: 0.4, ...fading(0.6) },
    { ...subDrop(noteAt(0, 2), 0.45), gain: 1.07 },
  ],
}
