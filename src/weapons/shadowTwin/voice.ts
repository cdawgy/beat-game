import type { Sound } from '../../music/soundStage'
import { around, fading, hall, pick, rippling } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

const shadowTune = [69, 72, 67, 69]

export const voice: WeaponVoice = {
  tick: () => [{ s: 'darbuka', n: 1, speed: around(0.8), cutoff: 1500, gain: 0.87, ...fading(0.05) }],
  feature: (step) => [
    { s: 'darbuka', n: 1, speed: 0.9, gain: 1.07, ...fading(0.05) },
    { s: 'violinsTremolo', note: pick(shadowTune, step), begin: 0.1, cutoff: 1600, gain: 0.67, ...fading(0.04) },
    { s: 'darbuka', n: 2, speed: 0.75, wait: 0.043, cutoff: 1200, gain: 1.07, ...fading(0.08) },
    { s: 'violinsTremolo', note: pick(shadowTune, step), begin: 0.1, wait: 0.043, cutoff: 1100, gain: 0.81, ...fading(0.14) },
  ],
  depth: (step) => [{ s: 'cellosShort', note: pick(shadowTune, step) - 12, begin: 0.02, cutoff: 900, gain: 0.77, ...fading(0.14) }],
  signature: () => [
    ...rippling([57, 60, 64], 0.043, { s: 'cellosShort', begin: 0.02, cutoff: 1600, gain: 0.77, ...fading(0.3), ...hall }),
    ...[0, 0.043, 0.086].map((wait): Sound => ({ s: 'darbuka', n: 1, speed: 0.8, wait, gain: 0.87, ...fading(0.08), ...hall })),
    { s: 'violinsTremolo', note: 72, begin: 0.1, cutoff: 1800, gain: 0.77, ...fading(0.7), ...hall },
  ],
}
