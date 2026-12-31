import type { Sound } from '../soundStage'
import { pulsing } from '../voiceTools'

const held = (seconds: number) => ({ attack: 0.003, decay: 0.1, sustain: 0.8, release: 0.05, lasts: seconds })

const aboveTheSub = { hcutoff: 105 }

export const growl = (note: number, vowel: string, seconds: number): Sound => ({ s: 'sawtooth', note, fmi: 2.6, fmh: 0.5, vowel, distort: 2.6, ...held(seconds) })
export const wobble = (note: number, brightness: number, seconds: number): Sound => ({ s: 'sawtooth', note, cutoff: brightness, resonance: 5, ftype: '24db', distort: 1.8, ...pulsing(16), ...aboveTheSub, ...held(seconds) })
export const organBass = (note: number, seconds: number): Sound => ({ s: 'sine', note, fmi: 1.7, fmh: 2, fmdecay: 0.1, fmsustain: 0.12, ...held(seconds) })

export const warpedBass = (note: number, bend: number, seconds: number): Sound => ({
  s: 'supersaw', note, unison: 3, detune: 0.24, spread: 0.15, penv: bend, pdecay: 0.14, cutoff: 260, lpenv: 3.4, lpdecay: 0.2, lpsustain: 0.22, resonance: 7, ftype: '24db', distort: 1.4, ...aboveTheSub, ...held(seconds),
})

export const reese = (note: number, brightness: number, seconds: number): Sound => ({ s: 'supersaw', note, unison: 4, detune: 0.36, spread: 0.3, cutoff: brightness, resonance: 2, ftype: '24db', distort: 1, ...aboveTheSub, ...held(seconds) })
export const neuroBass = (note: number, brightness: number, seconds: number): Sound => ({ s: 'sawtooth', note, fmi: 2, fmh: 1.5, cutoff: brightness, lpenv: 2, lpdecay: 0.12, resonance: 3, distort: 3, ...aboveTheSub, ...held(seconds) })
export const subDrop = (note: number, seconds: number): Sound => ({ s: 'sine', note, penv: 14, pdecay: 0.05, attack: 0.002, decay: seconds, sustain: 0, release: 0.02, lasts: seconds })
