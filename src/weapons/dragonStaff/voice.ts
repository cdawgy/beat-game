import { around, hall } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

export const voice: WeaponVoice = {
  tick: () => [{ s: 'pink', attack: 0.008, decay: 0.09, sustain: 0, bpf: around(1500, 0.15), bpq: 0.8, gain: 3.6, lasts: 0.1 }],
  feature: () => [{ s: 'pink', attack: 0.012, decay: 0.2, sustain: 0, bpf: around(1300, 0.15), bpq: 0.7, bpenv: 1.2, bpdecay: 0.12, gain: 5.2, lasts: 0.24 }],
  depth: () => [{ s: 'brown', attack: 0.01, decay: 0.24, sustain: 0, lpf: 600, lpenv: 2, lpdecay: 0.2, gain: 3, lasts: 0.28 }],
  signature: () => [
    { s: 'brown', attack: 0.02, decay: 0.7, sustain: 0, lpf: 500, lpenv: 3, lpdecay: 0.5, gain: 3, lasts: 0.8 },
    { s: 'cellosShort', note: 45, gain: 0.6, ...hall },
    { s: 'choir', note: 57, attack: 0.01, release: 0.2, lasts: 0.4, gain: 0.5, ...hall },
  ],
}
