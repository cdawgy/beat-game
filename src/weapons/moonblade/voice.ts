import { around, fading, hall, pick, rippling } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

const crescentTune = [76, 72, 76, 69]

export const voice: WeaponVoice = {
  tick: (step) => [{ s: 'psaltery', note: pick(crescentTune, step), begin: 0.25, cutoff: 2500, gain: 3.79, ...fading(0.05) }],
  feature: (step) => [
    { s: 'psaltery', note: pick(crescentTune, step), begin: 0.25, cutoff: 2600, gain: 3, ...fading(0.24), ...hall },
    { s: 'crash', n: 0, begin: 0.02, speed: around(0.9), hcutoff: 2500, gain: 1.08, ...fading(0.08) },
  ],
  depth: (step) => [{ s: 'psaltery', note: pick(crescentTune, step) - 7, begin: 0.25, cutoff: 1600, gain: 1.66, ...fading(0.24), ...hall }],
  signature: () => [
    ...rippling([69, 76, 81, 88], 0.018, { s: 'psaltery', begin: 0.25, cutoff: 3000, gain: 0.88, ...fading(0.7), ...hall }),
    { s: 'cellosTremolo', note: 57, begin: 0.1, gain: 0.45, ...fading(0.8) },
    { s: 'crash', n: 0, begin: 0.02, hcutoff: 1500, gain: 0.66, ...fading(0.4) },
  ],
}
