import type { Passive } from '../../world/arsenalTypes'

export const emberHeart: Passive = {
  name: 'Ember Heart', rune: 'ᛖ', colour: '#ff5c4d',
  introduction: 'Every weapon does 14% more damage.',
  maxLevel: 5,
  powers: { damage: 0.14 },
}
