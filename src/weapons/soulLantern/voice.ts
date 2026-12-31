import type { Sound } from '../../music/soundStage'
import { fading, hall, pick, rippling } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

const lanternTune = [84, 79, 88, 81]

export const voice: WeaponVoice = {
  tick: (step) => [{ s: 'fmKeys', note: pick(lanternTune, step), hcutoff: 600, gain: 0.77, ...fading(0.06) }],
  feature: (step) => [
    { s: 'flute', note: pick(lanternTune, step), begin: 0.05, penv: -12, pdecay: 0.2, gain: 1.46, ...fading(0.26), ...hall },
    { s: 'fmKeys', note: pick(lanternTune, step) - 12, gain: 0.59, ...fading(0.2), ...hall },
  ],
  depth: (step) => [{ s: 'flute', note: pick(lanternTune, step) - 5, begin: 0.05, penv: -12, pdecay: 0.2, gain: 0.86, ...fading(0.26), ...hall }],
  signature: () => [
    ...[57, 69].map((note): Sound => ({ s: 'fmKeys', note, gain: 0.47, ...fading(0.8), ...hall })),
    ...rippling([69, 72, 76, 81], 0.03, { s: 'flute', begin: 0.05, penv: -7, pdecay: 0.35, gain: 0.47, ...fading(0.9), ...hall }),
    { s: 'violinsTremolo', note: 81, begin: 0.1, gain: 0.28, ...fading(0.7), ...hall },
  ],
}
