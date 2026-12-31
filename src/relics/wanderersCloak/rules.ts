import { achieve } from '../../profile/deedKinds'
import type { Passive } from '../../world/arsenalTypes'

export const wanderersCloak: Passive = {
  name: "Wanderer's Cloak", rune: 'ᚱ', colour: '#7f9f8a',
  introduction: 'A 5% chance to slip away from any hit.',
  maxLevel: 5,
  powers: { dodgeChance: 0.05 },
  deed: achieve('cleanSolo', 'Finish a solo in the Midnight Quarter without being hit.'),
}
