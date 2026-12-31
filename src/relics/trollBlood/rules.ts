import { achieve } from '../../profile/deedKinds'
import type { Passive } from '../../world/arsenalTypes'

export const trollBlood: Passive = {
  name: 'Troll Blood', rune: 'ᚢ', colour: '#6fcf5a',
  introduction: 'You slowly heal all the time.',
  maxLevel: 5,
  powers: { healingPerSecond: 0.25 },
  deed: achieve('nothingWithered', 'Bring a dead field to bloom after the ash has reached for it, without losing any of it.'),
}
