import type { Sound } from '../../music/soundStage'
import { around, either, fading, hall } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

const gongInA = 34.63

export const voice: WeaponVoice = {
  tick: () => [{ s: 'gong', note: gongInA + 12, hcutoff: 700, gain: 1.03, ...fading(0.05) }],
  feature: () => [
    { s: 'gong', note: gongInA + 12, hcutoff: 600, gain: 0.86, ...fading(0.22) },
    { s: 'tomLow', n: either(2), speed: around(1.8), hcutoff: 250, gain: 0.58, ...fading(0.12) },
    { s: 'pink', attack: 0.002, decay: 0.06, sustain: 0, bandf: around(2400, 0.1), bandq: 0.7, gain: 2.39, lasts: 0.07 },
  ],
  depth: () => [{ s: 'gong', note: gongInA + 7, gain: 0.49, ...fading(0.26) }],
  signature: () => [
    ...[1.6, 1.3, 1].map((speed, index): Sound => ({ s: 'tomLow', n: 0, speed, wait: index * 0.03, gain: 0.53, ...fading(0.3), ...hall })),
    { s: 'gong', note: gongInA, gain: 0.6, ...fading(0.9), ...hall },
    { s: 'gong', note: gongInA + 12, gain: 0.53, ...fading(0.6) },
    { s: 'pink', attack: 0.002, decay: 0.3, sustain: 0, cutoff: 2500, gain: 0.68, lasts: 0.32 },
  ],
}
