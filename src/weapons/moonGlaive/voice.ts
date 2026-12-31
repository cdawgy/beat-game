import type { Sound } from '../../music/soundStage'
import { fading, hall, pick, pulsing } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

const glaiveTune = [84, 88, 86, 91, 88, 84, 91, 86]
const spinning = pulsing(32)

export const voice: WeaponVoice = {
  tick: (step) => [{ s: 'vibraphone', note: pick(glaiveTune, step), gain: 1.45, ...fading(0.05) }, { s: 'triangle', n: 0, speed: 0.8, gain: 0.4, ...fading(0.05) }],
  feature: (step) => [
    { s: 'vibraphone', note: pick(glaiveTune, step), ...spinning, gain: 2.11, ...fading(0.28), ...hall },
    { s: 'triangle', n: 0, speed: 0.8, ...spinning, gain: 0.87, ...fading(0.26) },
  ],
  depth: (step) => [{ s: 'fmKeys', note: pick(glaiveTune, step) - 12, hcutoff: 500, ...spinning, gain: 0.91, ...fading(0.24) }],
  signature: () => [
    ...[76, 81].map((note): Sound => ({ s: 'vibraphone', note, ...pulsing(24), pan: 0.2, gain: 1.88, ...fading(0.9), ...hall })),
    { s: 'vibraphone', note: 88, ...spinning, pan: 0.8, gain: 1.88, ...fading(0.7), ...hall },
    { s: 'triangle', n: 0, speed: 0.8, ...spinning, gain: 1.18, ...fading(0.6) },
  ],
}
