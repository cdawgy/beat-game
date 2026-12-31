import { around, either, fading, hall } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

export const voice: WeaponVoice = {
  tick: () => [{ s: 'vibraslap', hcutoff: 1500, gain: 1.05, ...fading(0.06) }],
  feature: () => [
    { s: 'whipCrack', n: either(2), speed: around(0.75), gain: 1.36, ...fading(0.1) },
    { s: 'vibraslap', speed: 0.8, hcutoff: 1000, gain: 0.8, ...fading(0.22) },
    { s: 'didgeridoo', note: 45, penv: -5, pdecay: 0.12, gain: 0.57, ...fading(0.18) },
  ],
  depth: () => [{ s: 'cabasa', n: 1, speed: 0.7, gain: 0.44, ...fading(0.16) }],
  signature: () => [
    { s: 'whipCrack', n: 0, speed: 0.85, gain: 1.63, ...fading(0.2), ...hall },
    { s: 'vibraslap', gain: 0.82, ...fading(0.8) },
    { s: 'didgeridoo', note: 45, penv: -7, pdecay: 0.35, gain: 0.9, ...fading(0.8) },
  ],
}
