import { fading, hall, pick } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

const spearTune = [57, 64, 57, 60]

export const voice: WeaponVoice = {
  tick: (step) => [{ s: 'timpani', note: pick(spearTune, step), penv: 5, pdecay: 0.03, hcutoff: 250, gain: 0.78, ...fading(0.06) }],
  feature: (step) => [
    { s: 'timpani', note: pick(spearTune, step), penv: 5, pdecay: 0.06, hcutoff: 200, gain: 1.04, ...fading(0.34) },
    { s: 'snareRoll', begin: 0.05, hcutoff: 900, cutoff: 3500, gain: 0.62, ...fading(0.3) },
  ],
  depth: (step) => [{ s: 'timpaniRoll', note: pick(spearTune, step) + 7, hcutoff: 250, gain: 0.52, ...fading(0.34) }],
  signature: () => [
    { s: 'timpani', note: 57, penv: 7, pdecay: 0.1, gain: 0.72, ...fading(0.8) },
    { s: 'timpaniRoll', note: 57, hcutoff: 200, gain: 0.54, ...fading(1) },
    { s: 'snareRoll', begin: 0.05, hcutoff: 1500, gain: 1.27, ...fading(0.9), ...hall },
    { s: 'whipCrack', n: 1, speed: 0.6, gain: 0.72, ...fading(0.1), ...hall },
  ],
}
