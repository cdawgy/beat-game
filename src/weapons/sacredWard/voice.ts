import { hall } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

export const voice: WeaponVoice = {
  tick: () => [{ s: 'fingerCymbal', speed: 1, release: 0.05, lasts: 0.05, hpf: 2500, gain: 0.9 }],
  feature: (step) => [{ s: 'handChimes', note: step % 8 ? 76 : 69, release: 0.15, lasts: 0.25, gain: 0.7, ...hall }],
  depth: (step) => [{ s: 'choir', note: step % 8 ? 72 : 69, attack: 0.012, release: 0.15, lasts: 0.22, gain: 0.55, ...hall }],
  signature: () => [
    ...[57, 64, 69, 76].map((note) => ({ s: 'choir', note, attack: 0.015, release: 0.4, lasts: 0.6, gain: 0.45, ...hall })),
    { s: 'handChimes', note: 81, gain: 0.5, ...hall },
  ],
}
