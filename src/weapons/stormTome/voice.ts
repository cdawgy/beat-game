import { hall, pick } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

const stormTune = [76, 72, 69, 74, 81, 76, 72, 79]

export const voice: WeaponVoice = {
  tick: () => [{ s: 'white', decay: 0.035, sustain: 0, hpf: 3000, gain: 2.2, lasts: 0.05 }],
  feature: (step) => [
    { s: 'sawtooth', note: pick(stormTune, step), penv: 19, pdecay: 0.03, decay: 0.09, sustain: 0, bpf: 2200, bpq: 1, gain: 2.8, lasts: 0.1, ...hall },
    { s: 'white', decay: 0.05, sustain: 0, hpf: 2600, gain: 1.2, lasts: 0.06 },
  ],
  depth: (step) => [{ s: 'marimba', note: pick(stormTune, step), gain: 0.7, lasts: 0.25, ...hall }],
  signature: () => [
    { s: 'white', decay: 0.4, sustain: 0, hpf: 1500, tremolo: 31, tremolodepth: 0.8, gain: 1.6, lasts: 0.45 },
    { s: 'whipCrack', n: 0, speed: 0.9, gain: 1.4 },
    { s: 'handChimes', note: 81, gain: 0.9, ...hall },
  ],
}
