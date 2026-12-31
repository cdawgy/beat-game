import { around, hall } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

export const voice: WeaponVoice = {
  tick: () => [{ s: 'triangle', n: 1, release: 0.04, lasts: 0.05, hpf: 3000, gain: 0.9 }],
  feature: () => [{ s: 'anvil', n: 1, speed: around(1.7), hpf: 1600, release: 0.1, lasts: 0.08, gain: 0.8 }],
  depth: () => [{ s: 'cymbalScrape', begin: 0.2, speed: around(1.8), release: 0.06, lasts: 0.12, gain: 0.8 }],
  signature: () => [
    { s: 'cymbalScrape', begin: 0.1, speed: 1.2, release: 0.3, lasts: 0.4, gain: 1.2, ...hall },
    { s: 'anvil', n: 1, speed: 1.2, hpf: 900, release: 0.4, lasts: 0.3, gain: 0.9, ...hall },
  ],
}
