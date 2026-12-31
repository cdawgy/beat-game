import { achieve } from '../../profile/deedKinds'
import type { Passive } from '../../world/arsenalTypes'

export const swiftBoots: Passive = {
  name: 'Swift Boots', rune: 'ᛖ', colour: '#8fe0ff',
  introduction: 'You move 5% faster.',
  maxLevel: 5,
  powers: { pace: 0.05 },
  deed: achieve('neverCaught', 'Finish a realm of the Revel without once moving in a hush.'),
}
