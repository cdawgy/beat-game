import type { Passive } from '../../world/arsenalTypes'

export const giantsBelt: Passive = {
  name: "Giant's Belt", rune: 'ᛒ', colour: '#ff9d7d',
  introduction: 'Every weapon is 12% bigger.',
  maxLevel: 5,
  powers: { size: 0.12 },
}
