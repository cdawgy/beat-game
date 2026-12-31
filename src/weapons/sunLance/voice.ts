import type { Sound } from '../../music/soundStage'
import { fading, hall, pick } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

const sunTune = [[81, 88], [79, 86], [81, 88], [76, 84]]

export const voice: WeaponVoice = {
  tick: (step) => [{ s: 'violinsShort', note: pick(sunTune, step)[1], begin: 0.02, hcutoff: 900, gain: 0.75, ...fading(0.05) }],
  feature: (step) => [
    ...pick(sunTune, step).map((note): Sound => ({ s: 'violinsShort', note, begin: 0.02, hcutoff: 500, gain: 0.65, ...fading(0.17), ...hall })),
    { s: 'triangle', n: 0, gain: 0.43, ...fading(0.14) },
  ],
  depth: (step) => pick(sunTune, step).map((note): Sound => ({ s: 'organ', note: note - 12, begin: 0.05, gain: 0.68, ...fading(0.18) })),
  signature: () => [
    ...[69, 76, 81, 88].map((note, index): Sound => ({ s: 'violinsLong', note, begin: 0.06, pan: 0.2 + index * 0.2, gain: 0.67, ...fading(0.6), ...hall })),
    ...[57, 64, 69].map((note): Sound => ({ s: 'organ', note, begin: 0.05, gain: 0.42, ...fading(0.8), ...hall })),
    { s: 'triangle', n: 0, gain: 0.56, ...fading(0.6), ...hall },
  ],
}
