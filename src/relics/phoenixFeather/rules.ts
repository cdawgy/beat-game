import { reach } from '../../profile/deedKinds'
import type { Passive } from '../../world/arsenalTypes'

export const phoenixFeather: Passive = {
  name: 'Phoenix Feather', rune: 'ᚲ', colour: '#ff8a3c',
  introduction: 'Once each run, rise again when you fall. Higher levels bring you back stronger.',
  maxLevel: 3,
  powers: { rising: (level) => 0.2 + 0.2 * level },
  deed: reach('sleepersField', "the Sleepers' Field"),
}
