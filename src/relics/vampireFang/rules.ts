import { reach } from '../../profile/deedKinds'
import type { Passive } from '../../world/arsenalTypes'

export const vampireFang: Passive = {
  name: 'Vampire Fang', rune: 'ᚦ', colour: '#e0405c',
  introduction: 'A slain enemy has a 2% chance to heal you a little.',
  maxLevel: 5,
  powers: { drainChance: 0.02 },
  deed: reach('venomGardens', 'the Venom Gardens'),
}
