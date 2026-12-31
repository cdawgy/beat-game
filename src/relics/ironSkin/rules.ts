import { achieve } from '../../profile/deedKinds'
import type { Passive } from '../../world/arsenalTypes'

export const ironSkin: Passive = {
  name: 'Iron Skin', rune: 'ᛒ', colour: '#a8b4c4',
  introduction: 'You take 6% less damage.',
  maxLevel: 5,
  powers: { damageBlocked: 0.06 },
  deed: achieve('stormTempleWithoutFalling', 'Climb the Storm Temple without falling.'),
}
