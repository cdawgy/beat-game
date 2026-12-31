import type { Sound } from '../../music/soundStage'
import { around, fading, hall, pick, pulsing } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

const cawTune = [67, 72, 64, 69]
const croaking = pulsing(64)

export const voice: WeaponVoice = {
  tick: (step) => [{ s: 'violinsLong', note: pick(cawTune, step), begin: 0.06, penv: 3, pdecay: 0.04, ...croaking, hcutoff: 500, gain: 2.53, ...fading(0.055) }],
  feature: (step) => [
    ...[0, 0.4].map((detune): Sound => ({ s: 'violinsLong', note: pick(cawTune, step) + detune, begin: 0.06, penv: 4, pdecay: 0.12, ...croaking, hcutoff: 800, gain: 2.1, ...fading(0.17) })),
    { s: 'shakerSlap', n: 0, begin: 0.05, speed: around(0.9), cutoff: 5000, gain: 2.1, ...fading(0.07) },
  ],
  depth: (step) => [{ s: 'violinsLong', note: pick(cawTune, step) - 7, begin: 0.06, wait: 0.03, penv: 4, pdecay: 0.12, ...croaking, hcutoff: 700, gain: 1.84, ...fading(0.17) }],
  signature: () => [
    ...[76, 72, 79, 74].map((note, index): Sound => ({ s: 'violinsLong', note, begin: 0.06, wait: index * 0.022, penv: 5, pdecay: 0.2, ...croaking, hcutoff: 900, pan: 0.2 + index * 0.2, gain: 1.71, ...fading(0.35), ...hall })),
    { s: 'violinsTremolo', note: 81, begin: 0.1, gain: 1.29, ...fading(0.6), ...hall },
  ],
}
