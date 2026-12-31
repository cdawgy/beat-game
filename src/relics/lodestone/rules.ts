import { reach } from '../../profile/deedKinds'
import type { Passive } from '../../world/arsenalTypes'

export const lodestone: Passive = {
  name: 'Lodestone', rune: 'ᛟ', colour: '#ff6f7a',
  introduction: 'Gems and gold come to you from 20% further away.',
  maxLevel: 5,
  powers: { pull: 0.2 },
  deed: reach('wreckShoals', 'the Wreck Shoals'),
}
