import { fading, hall, pick, rippling } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

const starTune = [[84, 76, 69], [81, 74, 67], [86, 79, 72], [84, 76, 64]]

export const voice: WeaponVoice = {
  tick: (step) => [{ s: 'piano', note: pick(starTune, step)[0], hcutoff: 700, gain: 0.69, ...fading(0.05) }],
  feature: (step) => [
    ...rippling(pick(starTune, step), 0.022, { s: 'piano', gain: 0.47, ...fading(0.2), ...hall }),
    { s: 'bellTree', begin: 0.3, gain: 0.56, ...fading(0.18) },
    { s: 'conga', n: 1, speed: 1.3, gain: 0.28, ...fading(0.12) },
  ],
  depth: (step) => [{ s: 'piano', note: pick(starTune, step)[2] - 12, gain: 0.58, ...fading(0.22), ...hall }],
  signature: () => [
    ...rippling([84, 81, 79, 76, 72, 69], 0.02, { s: 'piano', gain: 0.49, ...fading(0.6), ...hall }),
    { s: 'bellTree', gain: 0.42, ...fading(0.9), ...hall },
    { s: 'conga', n: 1, speed: 0.75, gain: 0.57, ...fading(0.3) },
  ],
}
