import { around, either, hall } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

export const voice: WeaponVoice = {
  tick: () => [{ s: 'frameDrumSmall', n: 1, speed: around(0.9), gain: 0.6, lasts: 0.12 }],
  feature: () => [
    { s: 'warDrumMuted', n: either(3), speed: around(1.3), gain: 0.8, lasts: 0.2 },
    { s: 'anvil', n: either(3), speed: around(0.8), hpf: 1200, release: 0.08, lasts: 0.09, gain: 0.2 },
  ],
  depth: () => [{ s: 'giantDrum', n: 2, speed: around(0.95), gain: 0.5, lasts: 0.25 }],
  signature: () => [
    { s: 'warDrum', n: 0, speed: 0.9, gain: 1, lasts: 0.8 },
    { s: 'timpani', note: 45, gain: 0.6, lasts: 0.8 },
    { s: 'anvil', n: 1, speed: 0.6, release: 0.4, lasts: 0.4, gain: 0.3, ...hall },
  ],
}
