import type { Sound } from '../../music/soundStage'
import { fading, hall, pick, rippling } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

const frostTune = [[81, 88], [79, 86], [76, 84], [81, 88]]

export const voice: WeaponVoice = {
  tick: () => [{ s: 'windChimes', begin: 0.2, gain: 0.86, ...fading(0.05) }],
  feature: (step) => [
    ...pick(frostTune, step).map((note): Sound => ({ s: 'harpsichord', note, hcutoff: 600, gain: 0.62, ...fading(0.18), ...hall })),
    { s: 'windChimes', begin: 0.2, gain: 0.55, ...fading(0.14) },
  ],
  depth: (step) => [{ s: 'fmKeys', note: pick(frostTune, step)[0] - 12, gain: 0.57, ...fading(0.22) }],
  signature: () => [
    ...rippling([88, 81, 76, 69], 0.012, { s: 'harpsichord', hcutoff: 400, gain: 0.51, ...fading(0.5), ...hall }),
    { s: 'windChimes', begin: 0.2, gain: 0.74, ...fading(0.8), ...hall },
    { s: 'woodblock', n: 1, speed: 1.4, gain: 0.47, ...fading(0.05) },
  ],
}
