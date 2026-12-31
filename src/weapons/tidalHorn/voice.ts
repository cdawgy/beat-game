import type { Sound } from '../../music/soundStage'
import { fading, hall, pick } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

const conchTune = [72, 69, 76, 69]
const blown = { attack: 0.004, decay: 0.08, sustain: 0.75, release: 0.06, lasts: 0.19 }

export const voice: WeaponVoice = {
  tick: (step) => [{ s: 'ocarina', note: pick(conchTune, step), begin: 0.04, gain: 1.36, ...fading(0.06) }],
  feature: (step) => [
    { s: 'ocarina', note: pick(conchTune, step), begin: 0.04, penv: -4, pdecay: 0.06, gain: 1.21, ...blown, ...hall },
    { s: 'didgeridoo', note: pick(conchTune, step) - 12, penv: -4, pdecay: 0.06, cutoff: 2500, gain: 0.61, ...blown, ...hall },
    { s: 'pink', attack: 0.012, decay: 0.2, sustain: 0, cutoff: 900, lpenv: 1.5, lpdecay: 0.15, gain: 1.93, lasts: 0.22 },
  ],
  depth: (step) => [{ s: 'flute', note: pick(conchTune, step) - 7, begin: 0.05, penv: -4, pdecay: 0.06, cutoff: 1500, gain: 0.55, ...fading(0.22) }],
  signature: () => [
    ...[64, 69, 76].map((note): Sound => ({ s: 'ocarina', note, begin: 0.04, penv: -5, pdecay: 0.1, gain: 0.54, ...fading(1), ...hall })),
    { s: 'didgeridoo', note: 57, penv: -5, pdecay: 0.1, cutoff: 2000, gain: 0.54, ...fading(0.8), ...hall },
    { s: 'pink', attack: 0.012, decay: 0.8, sustain: 0, cutoff: 900, lpenv: 2.5, lpdecay: 0.6, gain: 2.42, lasts: 0.82 },
  ],
}
