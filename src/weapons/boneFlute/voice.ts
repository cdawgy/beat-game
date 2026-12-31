import { around, fading, hall, pick, rippling } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

const fluteTune = [84, 88, 86, 91, 88, 84, 86, 93]

export const voice: WeaponVoice = {
  tick: (step) => [{ s: 'recorder', note: pick(fluteTune, step), begin: 0.02, gain: 1.7, ...fading(0.05) }],
  feature: (step) => [
    { s: 'recorder', note: pick(fluteTune, step), begin: 0.02, gain: 1.4, ...fading(0.18), ...hall },
    { s: 'woodblock', n: 0, speed: around(1.1), gain: 0.56, ...fading(0.03) },
    { s: 'pink', attack: 0.004, decay: 0.12, sustain: 0, bandf: 3200, bandq: 1.2, gain: 6.99, lasts: 0.13 },
  ],
  depth: (step) => [{ s: 'ocarina', note: pick(fluteTune, step) - 12, begin: 0.02, gain: 0.81, ...fading(0.18), ...hall }],
  signature: () => [
    { s: 'recorder', note: 81, begin: 0.02, gain: 0.87, ...fading(0.6), ...hall },
    { s: 'recorder', note: 88, begin: 0.02, gain: 0.87, ...fading(0.6), ...hall },
    ...rippling([88, 84, 81, 76, 81], 0.03, { s: 'marimba', gain: 0.75, ...fading(0.12) }),
  ],
}
