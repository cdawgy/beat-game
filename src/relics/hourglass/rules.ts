import { survive } from '../../profile/deedKinds'
import type { Passive } from '../../world/arsenalTypes'

export const hourglass: Passive = {
  name: 'Hourglass', rune: 'ᛝ', colour: '#ffe0a0',
  introduction: 'You stay safe for longer after every hit.',
  maxLevel: 5,
  powers: { secondsSafe: 0.15 },
  deed: survive(12),
}
