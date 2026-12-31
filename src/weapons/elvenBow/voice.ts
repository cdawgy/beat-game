import { hall, pick } from '../../music/voiceTools'
import type { WeaponVoice } from '../../music/weaponVoices'

const bowTune = [81, 76, 72, 76, 74, 79, 76, 81, 84, 81, 79, 76, 74, 76, 79, 84]

export const voice: WeaponVoice = {
  tick: (step) => [{ s: 'danTranh', note: pick(bowTune, step), release: 0.05, lasts: 0.06, gain: 0.4 }],
  feature: (step) => [{ s: 'violinsPluck', note: pick(bowTune, step), release: 0.1, lasts: 0.16, gain: 0.8, ...hall }],
  depth: (step) => [{ s: 'harp', note: pick(bowTune, step) - 12, release: 0.12, lasts: 0.2, gain: 0.5, ...hall }],
  signature: () => [69, 76, 81, 84].map((note, index) => ({ s: 'harp', note, wait: index * 0.02, gain: 0.6, ...hall })),
}
