import { achieve } from '../../profile/deedKinds'
import type { Passive } from '../../world/arsenalTypes'

export const frozenTear: Passive = {
  name: 'Frozen Tear', rune: 'ᚺ', colour: '#a8ecff',
  introduction: 'Every hit slows an enemy by 7% for a moment.',
  maxLevel: 5,
  powers: { chill: 0.07 },
  deed: achieve('longRide', 'Ride one gale for 80 units without being hit.'),
}
